// Quick utility — print every asset in this Cloudinary account so we can
// see the exact public_id / folder structure that was used during upload.
//
// Usage:  npm run cloudinary:list

import 'dotenv/config';
import { v2 as cloudinary } from 'cloudinary';

const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } =
  process.env;

if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_API_KEY || !CLOUDINARY_API_SECRET) {
  console.error('Missing creds in .env');
  process.exit(1);
}

cloudinary.config({
  cloud_name: CLOUDINARY_CLOUD_NAME,
  api_key: CLOUDINARY_API_KEY,
  api_secret: CLOUDINARY_API_SECRET,
});

console.log(`\nCloud: ${CLOUDINARY_CLOUD_NAME}\n`);

// Search both image and video resource types — videos live in a separate
// namespace from images on Cloudinary's side.
for (const type of ['image', 'video']) {
  const res = await cloudinary.api.resources({
    resource_type: type,
    max_results: 100,
  });
  console.log(`── ${type.toUpperCase()}S (${res.resources.length}) ──`);
  for (const r of res.resources) {
    console.log(`  public_id: ${r.public_id}`);
    console.log(`     format: ${r.format}`);
    console.log(`        url: ${r.secure_url}`);
    console.log();
  }
}
