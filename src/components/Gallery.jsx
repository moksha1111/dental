import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import brand from '../config/brand';
import { Badge } from './ui/primitives';

// Adapted from the zoom-parallax prompt.
//
//  - TS interface dropped (JSX); images come from brand.config so a rebrand
//    only edits one file
//  - Lenis smooth-scroll dependency dropped — the page already has CSS
//    `scroll-behavior: smooth` declared globally
//  - shadcn `cn()` util replaced with inline class strings on the optional
//    intro spotlight
//  - Wrapped in a real <section id="gallery"> so the nav anchor works, with
//    an intro header (eyebrow / heading / subtitle) above the parallax

// Each image gets a unique target scale; index 0 (the centerpiece) ends at
// 4×, the corner-piece images at 8× and 9× zoom much more dramatically.
//
// If `videoSrc` is provided, index 0 renders a `<video>` (autoplay, loop,
// muted, playsInline) instead of an `<img>` — so the centerpiece becomes a
// looping clinic clip that zooms in just like the still version would have.
function ZoomParallax({ images, videoSrc, videoPoster }) {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end end'],
  });

  const scale4 = useTransform(scrollYProgress, [0, 1], [1, 4]);
  const scale5 = useTransform(scrollYProgress, [0, 1], [1, 5]);
  const scale6 = useTransform(scrollYProgress, [0, 1], [1, 6]);
  const scale8 = useTransform(scrollYProgress, [0, 1], [1, 8]);
  const scale9 = useTransform(scrollYProgress, [0, 1], [1, 9]);

  const scales = [scale4, scale5, scale6, scale5, scale6, scale8, scale9];

  return (
    <div ref={container} className="relative h-[300vh]">
      <div className="sticky top-0 h-screen overflow-hidden">
        {images.map(({ src, alt }, index) => {
          const scale = scales[index % scales.length];
          // Per-index position overrides — same Tailwind arbitrary-value
          // selectors as the source prompt so the layout matches exactly.
          const positionClass =
            index === 1
              ? '[&>div]:!-top-[30vh] [&>div]:!left-[5vw] [&>div]:!h-[30vh] [&>div]:!w-[35vw]'
              : index === 2
              ? '[&>div]:!-top-[10vh] [&>div]:!-left-[25vw] [&>div]:!h-[45vh] [&>div]:!w-[20vw]'
              : index === 3
              ? '[&>div]:!left-[27.5vw] [&>div]:!h-[25vh] [&>div]:!w-[25vw]'
              : index === 4
              ? '[&>div]:!top-[27.5vh] [&>div]:!left-[5vw] [&>div]:!h-[25vh] [&>div]:!w-[20vw]'
              : index === 5
              ? '[&>div]:!top-[27.5vh] [&>div]:!-left-[22.5vw] [&>div]:!h-[25vh] [&>div]:!w-[30vw]'
              : index === 6
              ? '[&>div]:!top-[22.5vh] [&>div]:!left-[25vw] [&>div]:!h-[15vh] [&>div]:!w-[15vw]'
              : '';

          // Centerpiece swaps to <video> when videoSrc is set in brand.js.
          // muted + playsInline are both required for autoplay to work on
          // iOS/Safari. `pointer-events-none` so the underlying scroll
          // container still controls the section.
          const isVideoCenterpiece = index === 0 && videoSrc;

          return (
            <motion.div
              key={index}
              style={{ scale }}
              className={`absolute top-0 flex h-full w-full items-center justify-center ${positionClass}`}
            >
              <div className="relative h-[25vh] w-[25vw]">
                {isVideoCenterpiece ? (
                  <video
                    src={videoSrc}
                    poster={videoPoster || undefined}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="h-full w-full object-cover rounded-md pointer-events-none"
                  />
                ) : (
                  <img
                    src={src}
                    alt={alt || `Gallery image ${index + 1}`}
                    className="h-full w-full object-cover rounded-md"
                    draggable="false"
                  />
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

export default function Gallery() {
  const { gallery } = brand;
  return (
    <section id="gallery" className="relative w-full">
      {/* Intro header above the parallax — anchors the section visually so
          the user knows where they've landed when ANATOMY / GALLERY anchors
          fire. */}
      <div className="relative flex min-h-[60vh] items-center justify-center bg-cloud dark:bg-ink px-6 py-24 md:py-32">
        {/* Soft sky-tinted radial spotlight behind the heading */}
        <div
          aria-hidden
          className="
            pointer-events-none absolute left-1/2 top-1/2 h-[120vmin] w-[120vmin]
            -translate-x-1/2 -translate-y-1/2 rounded-full blur-[40px]
            bg-[radial-gradient(ellipse_at_center,rgba(164,216,232,0.25),transparent_55%)]
          "
        />
        <div className="relative text-center max-w-2xl">
          <Badge>{gallery.eyebrow}</Badge>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[0.95] tracking-tightest text-ink dark:text-cloud text-balance">
            {gallery.heading}
            <br />
            <span className="text-skydeep">{gallery.italicHeading}</span>
          </h2>
          <p className="mt-5 text-ink/70 dark:text-cloud/70 text-base md:text-lg leading-relaxed text-balance">
            {gallery.subtitle}
          </p>
        </div>
      </div>

      {/* The zoom-parallax itself — 300vh of scroll, sticky inner.
          Centerpiece becomes a looping video when brand.gallery.centerpieceVideo
          is set; falls back to images[0] if not. */}
      <ZoomParallax
        images={gallery.images}
        videoSrc={gallery.centerpieceVideo}
        videoPoster={gallery.centerpiecePoster}
      />
    </section>
  );
}
