import { useEffect, useRef, useState } from 'react';
import { drawFrameCover } from '../lib/frameExtractor';
import brand from '../config/brand';

// Sticky scroll-canvas section — same engine as aero/vex/vr/restaurant.
// Parent App pre-bakes every frame of the anatomy clip into an ImageBitmap
// cache, then this component paints the cached frame that matches the
// user's scroll position. No `<video>.currentTime` scrubbing.
//
// Four cards (one per tooth component) fade in/out at staggered scroll
// ranges so the section reads as a guided tour rather than a passive loop.

function smoothstep(a, b, x) {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}
function cardOpacity(p, [a, b]) {
  const span = b - a;
  const inEnd = a + span * 0.28;
  const outStart = b - span * 0.28;
  if (p < a || p > b) return 0;
  if (p < inEnd) return smoothstep(a, inEnd, p);
  if (p > outStart) return 1 - smoothstep(outStart, b, p);
  return 1;
}

export default function Anatomy({ frames }) {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const framesRef = useRef(frames);
  const lastDrawnRef = useRef(-1);
  const rafRef = useRef(0);
  const [progress, setProgress] = useState(0);
  framesRef.current = frames;

  const sizeCanvas = () => {
    const c = canvasRef.current;
    if (!c) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const r = c.getBoundingClientRect();
    const w = Math.max(1, Math.round(r.width * dpr));
    const h = Math.max(1, Math.round(r.height * dpr));
    if (c.width !== w) c.width = w;
    if (c.height !== h) c.height = h;
    const ctx = c.getContext('2d', { alpha: false });
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    lastDrawnRef.current = -1;
  };

  const schedule = () => {
    if (rafRef.current) return;
    rafRef.current = requestAnimationFrame(paint);
  };

  const paint = () => {
    rafRef.current = 0;
    const c = canvasRef.current;
    const s = sectionRef.current;
    if (!c || !s) return;
    const r = s.getBoundingClientRect();
    const vh = window.innerHeight;
    const scrollable = r.height - vh;
    const scrolled = Math.max(0, Math.min(scrollable, -r.top));
    const p = scrollable > 0 ? scrolled / scrollable : 0;
    setProgress(p);

    const fs = framesRef.current;
    const ctx = c.getContext('2d', { alpha: false });
    const W = c.clientWidth;
    const H = c.clientHeight;

    // Theme-aware fill — read `.dark` on each paint so toggling mid-scroll
    // updates the canvas backdrop without a re-render.
    const bg = document.documentElement.classList.contains('dark')
      ? '#0a1929'
      : '#ffffff';

    if (!fs || !fs.length) {
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);
      lastDrawnRef.current = -1;
      return;
    }
    const idx = Math.min(fs.length - 1, Math.floor(p * fs.length));
    if (idx === lastDrawnRef.current) return;
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);
    drawFrameCover(ctx, fs[idx], W, H);
    lastDrawnRef.current = idx;
  };

  useEffect(() => {
    sizeCanvas();
    const ro = new ResizeObserver(() => {
      sizeCanvas();
      schedule();
    });
    if (canvasRef.current) ro.observe(canvasRef.current);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const on = () => schedule();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    schedule();
    return () => {
      window.removeEventListener('scroll', on);
      window.removeEventListener('resize', on);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    lastDrawnRef.current = -1;
    schedule();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [frames]);

  const { anatomy } = brand;

  return (
    <section
      ref={sectionRef}
      id="anatomy"
      className="relative w-full"
      // 420 vh ≈ four viewports of scroll — gives the 5-second clip enough
      // room to feel deliberate and lets each card breathe.
      style={{ height: '420vh' }}
      aria-label="Tooth anatomy scroll reveal"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-cloud dark:bg-ink">
        {/* Canvas — full bleed */}
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

        {/* Soft vignette so the canvas edges bleed into the page */}
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_85%_70%_at_50%_50%,transparent_55%,rgba(255,255,255,0.65)_100%)] dark:bg-[radial-gradient(ellipse_85%_70%_at_50%_50%,transparent_55%,rgba(10,25,41,0.7)_100%)]"
        />

        {/* Floating spec cards */}
        {anatomy.cards.map((card) => {
          const o = cardOpacity(progress, card.range);
          if (o <= 0.001) return null;
          const sideClass =
            card.side === 'left'
              ? 'left-6 md:left-12 lg:left-20'
              : 'right-6 md:right-12 lg:right-20';
          return (
            <article
              key={card.id}
              className={`absolute top-1/2 -translate-y-1/2 max-w-sm rounded-2xl
                          border border-line bg-cloud/90
                          dark:border-seam dark:bg-night/85
                          backdrop-blur-md shadow-elevated
                          p-6 md:p-7 ${sideClass}`}
              style={{ opacity: o, transition: 'opacity 120ms linear' }}
            >
              <p className="text-[11px] font-medium uppercase tracking-wider text-ash dark:text-cloud/55 mb-3">
                {card.eyebrow}
              </p>
              <h3 className="font-display text-xl md:text-2xl font-extrabold leading-[1.15] tracking-tightest text-ink dark:text-cloud mb-3 text-balance">
                {card.title}
              </h3>
              <p className="text-sm leading-relaxed text-ink/70 dark:text-cloud/70 mb-5 text-balance">
                {card.body}
              </p>
              <div className="flex items-baseline justify-between pt-4 border-t border-line dark:border-seam">
                <span className="font-display text-2xl font-extrabold text-skydeep">
                  {card.metric}
                </span>
                <span className="text-[11px] font-medium uppercase tracking-wider text-ash dark:text-cloud/55">
                  {card.metricLabel}
                </span>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
