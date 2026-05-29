import { useEffect, useRef, useState } from 'react';
import Hero from './components/Hero';
import Anatomy from './components/Anatomy';
import BeforeAfter from './components/BeforeAfter';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import { extractFrames } from './lib/frameExtractor';

// Page order: Hero (home) → Anatomy (scroll-tied tooth explode) →
// BeforeAfter (services — whitening reveal slider) → Gallery (ZoomParallax
// of 7 dental images) → Testimonials (3D-arc carousel) → Footer.
//
// Frame extraction kicks off on mount and runs in the background — the
// Anatomy section paints a white placeholder until frames arrive (~1–2 s
// on a typical laptop for a 5-second 1300×708 clip).
// Served from Cloudinary (folder `dental/`, f_auto+q_auto for adaptive
// format/quality). Cloudinary sends Access-Control-Allow-Origin: * by
// default, so fetching as a Blob for frame extraction works without taint.
const VIDEO_URL =
  'https://res.cloudinary.com/dxzt93qkk/video/upload/f_auto,q_auto/anatomy_soddks.mp4';

export default function App() {
  const [bundle, setBundle] = useState(null);
  const startedRef = useRef(false);

  useEffect(() => {
    if (startedRef.current) return;
    startedRef.current = true;
    extractFrames(VIDEO_URL, { maxWidth: 1300 })
      .then((result) => {
        console.log(
          '[bright] anatomy frames=',
          result.frames.length,
          result.width + 'x' + result.height
        );
        setBundle(result);
      })
      .catch((err) => {
        console.error('[bright] frame extraction failed:', err);
      });
  }, []);

  return (
    <>
      <main>
        <Hero />
        <Anatomy frames={bundle?.frames || []} />
        <BeforeAfter />
        <Gallery />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}
