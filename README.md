# Bright — Modern dental-clinic landing page with scroll-tied anatomy + whitening reveal

> A premium dental-clinic landing page (the fictional Bright). Assembled from four component prompts (minimalist Hero · zoom-parallax gallery · circular testimonials · Footer7) and unified into a single calm-clinic design system. Three signature interactions: a 420 vh sticky scroll-canvas section that disassembles a tooth as you scroll (same `ImageBitmap` engine as `aero`/`pulse`/`vex`/`vr`/`tavolo`), a drag-reveal slider that compares before/after whitening, and a ZoomParallax gallery whose centerpiece is a looping clinic video. Light cloud-white is the default; a sun/moon toggle flips every section to dark. All heavy assets are served from Cloudinary with auto-format and auto-quality.

**[Live demo →](https://dental-ten-sigma.vercel.app/)**

![preview](docs/preview.gif)

## What it does

A landing page where the Hero opens with a `framer-motion` minimalist layout — a sky-blue disc behind a 3D-rendered tooth, a giant two-line overlay headline ("smile / bright."), and a four-link nav with a sun/moon theme toggle. A 420 vh sticky scroll section follows where a tooth-explode video plays frame-by-frame on a canvas as the user scrolls, with four anatomy spec-cards (Enamel · Dentin · Pulp · Root) fading in at staggered scroll positions. Below that, a drag-reveal slider compares stained and whitened teeth — pointer, touch, and arrow-key driven. Then a ZoomParallax gallery of seven images zooms dramatically through a 300 vh sticky section, with its centerpiece replaced by a looping clinic video. The page closes with a 3D-arc testimonial carousel (autoplay + keyboard nav) and a four-column footer.

## Tech

React 18 · Vite · Tailwind CSS v3 (`darkMode: 'class'`) · framer-motion · lucide-react · react-icons · Canvas 2D · `requestVideoFrameCallback` · Cloudinary (asset CDN with `f_auto,q_auto` transformations)

## Highlights

- **Frame extractor** (`src/lib/frameExtractor.js`) — downloads the source video as a Blob, plays it muted at 4× into a hidden `<video>`, captures each decoded frame via `requestVideoFrameCallback` as an `ImageBitmap`. Once finished, scroll only paints cached bitmaps to a DPR-aware canvas. Same engine as aero / vex / vr / tavolo.
- **Background frame extraction** — runs in `App.jsx` without blocking the rest of the page. The anatomy section paints a theme-aware placeholder until frames arrive, then fills in. Reads `.dark` on each paint so toggling mid-scroll updates the canvas background.
- **Before/after drag-reveal slider** (`src/components/BeforeAfter.jsx`) — two layered `<img>` tags, the top one clipped via `clip-path: inset(0 X% 0 0)` where X is driven by the handle position. Pointer, touch, and arrow keys all drive the same state. Ported from the Auralis headphones reveal engine.
- **ZoomParallax gallery** (`src/components/Gallery.jsx`) — `framer-motion`'s `useScroll` + `useTransform` per image, scale factors `1→4`, `1→5`, `1→6`, `1→8`, `1→9` per index. The centerpiece swaps from `<img>` to autoplay `<video>` when `brand.gallery.centerpieceVideo` is set.
- **3D-arc testimonial carousel** — circular-testimonials component ported from the prompt: TypeScript dropped, Next.js-only `<style jsx>` block moved to plain CSS in `index.css`, framer-motion word-blur quote animation preserved. Autoplay every 5 s; arrow keys + side buttons navigate manually and cancel autoplay.
- **Theme toggle** (`src/hooks/useTheme.js` + sun/moon button in the Hero nav) — an inline script in `index.html` adds the `dark` class to `<html>` before first paint (no flash on dark-mode reload). Light is the default; dark uses a `night` (#142436) surface + `seam` (#1f2f44) border palette. The anatomy canvas placeholder + the testimonial arrow buttons all flip with the theme.
- **Unified design system** — `src/components/ui/primitives.jsx` exposes `Badge` (three variants — `outline`/`solid`/`sky`) and `SectionLabel`. Every uppercase eyebrow and footer column title on the page routes through these. Three radius tiers (`rounded-full` for pills, `rounded-2xl` for cards, `rounded-xl` for chrome). Three shadow tokens (`shadow-card`/`shadow-elevated`/`shadow-glass`). Two text tiers (`text-ink` primary, `text-ink/70` secondary).
- **Type system** — Plus Jakarta Sans for the display headings, Inter for body/UI. Hero h1 `text-6xl → xl:text-9xl`; Section h2 `text-4xl → lg:text-7xl`. Single uppercase tracking value (`tracking-wider`) across every label.
- **Reload from the top** — inline script strips any `#anchor` hash from the URL before paint, disables `history.scrollRestoration`, and `scrollTo(0,0)` fires at four lifecycle moments (immediate / DOMContentLoaded / window-load / post-React-mount via rAF). A refresh from any section lands at the home view.
- **brand.js config pattern** (`src/config/brand.js`) — every per-clinic value (name, monogram, nav, contact, copy, all images, all videos, footer sections, social URLs) lives in one file. To rebrand for a new clinic: edit `brand.js`, upload their photos via `npm run cloudinary:upload`, paste new URLs back. ~30-45 minutes per client.
- **Cloudinary asset pipeline** (`scripts/upload-to-cloudinary.js`, `scripts/list-cloudinary.js`) — every image + video lives on Cloudinary with `f_auto,q_auto` baked into the delivery URLs, so each browser gets its best format (AVIF / WebP / AV1 / HEVC). Total saved bandwidth is roughly 60-70% vs raw uploads. Scripts are local-only and read creds from `.env`; the frontend never reads env vars.

## Run locally

```bash
npm install
npm run dev    # http://localhost:5203
```

## Build

```bash
npm run build
npm run preview
```

The `build` script invokes Vite via `node ./node_modules/vite/bin/vite.js build` so the executable bit isn't required — deploys cleanly to Vercel / Render / Netlify without setup beyond `npm run build` + `dist/` as output.

## Environment variables

The frontend reads **no environment variables** — Cloudinary delivery URLs are public and hardcoded into `brand.js` + `App.jsx`. Vercel / Render deploys need nothing custom set in the dashboard.

A `.env` file (gitignored) is required only for the maintenance scripts that upload to Cloudinary:

```
CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...
```

Copy `.env.example` to `.env` and fill in real values from your Cloudinary dashboard (Account Details → API Keys). Then:

```bash
npm run cloudinary:upload   # push every file in /public to your Cloudinary
npm run cloudinary:list     # print every asset currently in the account
```

The upload script prints the resulting delivery URLs at the end — paste them into `brand.js` (`hero.imageSrc`, `compare.beforeSrc`, `compare.afterSrc`, `gallery.centerpieceVideo`, `gallery.images[].src`) and `App.jsx` (`VIDEO_URL` for the anatomy frame extractor).

## Rebranding for a new clinic

1. Edit `src/config/brand.js` — name, monogram, contact info, nav links, all copy, all image alt text, anatomy spec-card body text, testimonial quotes, footer sections.
2. Upload the clinic's photos + video to Cloudinary (`npm run cloudinary:upload` after dropping them into `/public/`).
3. Paste the resulting URLs into the matching `brand.js` fields.
4. Optionally tweak `tailwind.config.js` palette values (`sky`, `skydeep`, `night`, `seam`) if the clinic has a different brand colour.
5. Deploy.

Typical per-client time: **30-45 minutes** vs ~3-5 hours without the config pattern.
