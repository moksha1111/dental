import { useCallback, useEffect, useRef, useState } from 'react';
import brand from '../config/brand';
import { Badge } from './ui/primitives';

// Ported from the Auralis reveal-slider engine. Adaptations for dental:
//   - Two layers are JPG/PNG photos (before/after teeth) instead of
//     headphone renders. Bottom layer = after; top layer = before, clipped
//     from the right based on handle position.
//   - Labels read "Before" / "After" and use the dental sky-blue accent.
//   - Image aspect ratio kept at 11/6 so the layout matches the original
//     proportions. If your before/after photos are different aspect, the
//     `object-cover` will crop sensibly; for a perfect fit, prepare both
//     images at the same dimensions before dropping in.
//
// Drag, touch, and arrow keys all move the handle. Default position is
// 50% so the user sees half of each image on first paint.
export default function BeforeAfter() {
  const { compare } = brand;
  const [position, setPosition] = useState(50); // % of container width
  const [dragging, setDragging] = useState(false);
  const containerRef = useRef(null);
  const draggingRef = useRef(false);

  const updateFromClientX = useCallback((clientX) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = clientX - rect.left;
    const pct = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setPosition(pct);
  }, []);

  const onPointerDown = (e) => {
    e.preventDefault();
    draggingRef.current = true;
    setDragging(true);
    updateFromClientX(e.clientX ?? e.touches?.[0]?.clientX ?? 0);
  };

  // Global listeners so the drag survives if the cursor leaves the image.
  useEffect(() => {
    const onMove = (e) => {
      if (!draggingRef.current) return;
      const clientX = e.clientX ?? e.touches?.[0]?.clientX;
      if (clientX == null) return;
      updateFromClientX(clientX);
    };
    const onUp = () => {
      draggingRef.current = false;
      setDragging(false);
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    window.addEventListener('touchmove', onMove, { passive: false });
    window.addEventListener('touchend', onUp);
    window.addEventListener('touchcancel', onUp);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      window.removeEventListener('touchmove', onMove);
      window.removeEventListener('touchend', onUp);
      window.removeEventListener('touchcancel', onUp);
    };
  }, [updateFromClientX]);

  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((p) => Math.max(0, p - 2));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((p) => Math.min(100, p + 2));
    } else if (e.key === 'Home') setPosition(0);
    else if (e.key === 'End') setPosition(100);
  };

  // Top image (before / stained) is clipped from the right by (100 - position)%.
  // So as the handle moves right, more of the after-state underneath is
  // revealed on the right.
  const clip = `inset(0 ${100 - position}% 0 0)`;

  return (
    <section
      id="compare"
      className="relative w-full bg-cloud dark:bg-ink py-24 md:py-32 px-6 md:px-10"
    >
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="flex flex-col items-center text-center gap-4 mb-12 md:mb-16">
          <Badge>{compare.eyebrow}</Badge>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[0.95] tracking-tightest text-ink dark:text-cloud text-balance">
            {compare.heading}
            <br />
            <span className="text-skydeep">{compare.italicHeading}</span>
          </h2>
          <p className="max-w-xl text-ink/70 dark:text-cloud/70 text-base md:text-lg leading-relaxed text-balance">
            {compare.subtitle}
          </p>
        </div>

        {/* Reveal canvas */}
        <div
          ref={containerRef}
          className={`relative w-full max-w-[920px] aspect-[11/6] mx-auto select-none rounded-2xl overflow-hidden bg-mist dark:bg-night border border-line dark:border-seam shadow-card ${
            dragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
          onMouseDown={onPointerDown}
          onTouchStart={onPointerDown}
        >
          {/* Bottom layer: after (clean / whitened) — always visible */}
          <img
            src={compare.afterSrc}
            alt="Teeth after whitening"
            draggable="false"
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          />

          {/* Top layer: before (stained) — clipped from the right */}
          <img
            src={compare.beforeSrc}
            alt="Teeth before whitening"
            draggable="false"
            style={{ clipPath: clip, WebkitClipPath: clip }}
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          />

          {/* Side labels — use the shared Badge primitive (solid + sky variants) */}
          <div className="pointer-events-none absolute top-4 left-4 md:top-6 md:left-6">
            <Badge variant="solid">{compare.beforeLabel}</Badge>
          </div>
          <div className="pointer-events-none absolute top-4 right-4 md:top-6 md:right-6">
            <Badge variant="sky">{compare.afterLabel}</Badge>
          </div>

          {/* Vertical reveal line */}
          <div
            className="absolute top-0 bottom-0 w-px bg-cloud dark:bg-cloud/80 pointer-events-none shadow-[0_0_0_1px_rgba(10,25,41,0.15)]"
            style={{ left: `${position}%`, transform: 'translateX(-0.5px)' }}
          />

          {/* Drag handle — stays light in both modes for visibility */}
          <button
            type="button"
            aria-label="Drag to compare before and after"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(position)}
            role="slider"
            onKeyDown={onKeyDown}
            onMouseDown={onPointerDown}
            onTouchStart={onPointerDown}
            className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 h-14 w-14 rounded-full bg-cloud text-ink shadow-[0_8px_30px_rgba(10,25,41,0.25)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.6)] ring-1 ring-line dark:ring-seam flex items-center justify-center transition-transform ${
              dragging
                ? 'scale-110 cursor-grabbing'
                : 'cursor-grab hover:scale-105'
            } focus:outline-none focus:ring-2 focus:ring-skydeep focus:ring-offset-2 focus:ring-offset-cloud dark:focus:ring-offset-ink`}
            style={{ left: `${position}%` }}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 22 22"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M8 5L4 11L8 17"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M14 5L18 11L14 17"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
