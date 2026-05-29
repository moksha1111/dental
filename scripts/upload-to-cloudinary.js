// Upload every asset in /public to Cloudinary's `nellure/dental/` folder
// and print a paste-ready map of filename → optimised delivery URL.
//
// Usage:
//   npm run cloudinary:upload
//
// Reads creds from .env (gitignored). The script is idempotent — re-running
// it overwrites existing assets in Cloudinary (same public_id) so you can
// safely run it after swapping a local file.

import 'dotenv/config';
import { v2 as cloudinary } from 'cloudinary';
import { readdirSync, statSync } from 'node:fs';
import { join, parse } from 'node:path';
import { fileURLToPath } from 'node:url';

// ── 1. Sanity-check creds ────────────────────────────────────────────────
const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } =
  process.env;

if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_API_KEY || !CLOUDINARY_API_SECRET) {
  console.error(
    '\n[upload-to-cloudinary] Missing Cloudinary creds in .env\n' +
      'Fill in CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, ' +
      'CLOUDINARY_API_SECRET in dental/.env and re-run.\n'
  );
  process.exit(1);
}

cloudinary.config({
  cloud_name: CLOUDINARY_CLOUD_NAME,
  api_key: CLOUDINARY_API_KEY,
  api_secret: CLOUDINARY_API_SECRET,
});

// ── 2. Find every asset in /public ───────────────────────────────────────
const __filename = fileURLToPath(import.meta.url);
const projectRoot = join(__filename, '../..');
const publicDir = join(projectRoot, 'public');

// Treat anything that isn't a known web asset as "skip". Favicons, .ico
// files, and Vite scaffolding stay in /public — only the heavy stuff goes
// to the CDN.
const IMAGE_EXTS = new Set(['.png', '.jpg', '.jpeg', '.webp', '.gif']);
const VIDEO_EXTS = new Set(['.mp4', '.webm', '.mov']);

const files = readdirSync(publicDir)
  .filter((f) => {
    const ext = parse(f).ext.toLowerCase();
    return IMAGE_EXTS.has(ext) || VIDEO_EXTS.has(ext);
  })
  .map((f) => {
    const ext = parse(f).ext.toLowerCase();
    return {
      filename: f,
      fullPath: join(publicDir, f),
      type: VIDEO_EXTS.has(ext) ? 'video' : 'image',
      sizeMb: (statSync(join(publicDir, f)).size / 1024 / 1024).toFixed(2),
    };
  });

if (files.length === 0) {
  console.log('[upload-to-cloudinary] No assets found in /public.');
  process.exit(0);
}

console.log(
  `\n[upload-to-cloudinary] Uploading ${files.length} file(s) to ` +
    `${CLOUDINARY_CLOUD_NAME}/nellure/dental/\n`
);

// ── 3. Upload sequentially (parallel upload tends to hit Cloudinary's
//      free-tier rate-limit and produce confusing errors) ────────────────
const urlMap = {};

for (const f of files) {
  const publicId = parse(f.filename).name; // e.g. "clinic" from "clinic.mp4"
  const folder = 'nellure/dental';

  process.stdout.write(`  ${f.filename} (${f.sizeMb} MB) … `);
  try {
    const res = await cloudinary.uploader.upload(f.fullPath, {
      folder,
      public_id: publicId,
      overwrite: true,
      resource_type: f.type,
      // Videos: don't transcode on upload (we apply f_auto,q_auto at
      // delivery time so each visitor gets their best format).
      // Images: same logic — leave the original, transform on delivery.
    });

    // Build the optimised delivery URL with f_auto,q_auto baked in.
    // For videos we also add a sensible max-width to cap bandwidth.
    const transform =
      f.type === 'video'
        ? 'f_auto,q_auto,w_1280,c_limit'
        : 'f_auto,q_auto,w_1600,c_limit';
    const deliveryUrl =
      `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/${f.type}/upload/` +
      `${transform}/${folder}/${publicId}.${f.type === 'video' ? 'mp4' : parse(f.filename).ext.slice(1)}`;

    urlMap[f.filename] = deliveryUrl;
    console.log('OK');
    void res; // avoid unused-var
  } catch (err) {
    console.log('FAIL');
    console.error('   →', err.message || err);
  }
}

// ── 4. Print paste-ready map ─────────────────────────────────────────────
console.log('\n' + '─'.repeat(72));
console.log('Done. Paste these URLs into src/config/brand.js + App.jsx:\n');
for (const [filename, url] of Object.entries(urlMap)) {
  console.log(`  ${filename.padEnd(22)} →  ${url}`);
}
console.log('\n' + '─'.repeat(72));
console.log(
  '\nNext: in brand.js, replace e.g. `imageSrc: "/tooth.png"` with the\n' +
    'matching Cloudinary URL above. Same for centerpieceVideo, before/after,\n' +
    'and any gallery entry. The anatomy video URL needs to go into App.jsx\n' +
    '(the `VIDEO_URL` constant) since that\'s read by the frame extractor.\n'
);
