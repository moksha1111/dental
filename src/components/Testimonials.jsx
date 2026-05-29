import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import brand from '../config/brand';
import { Badge } from './ui/primitives';

// Adapted from the circular-testimonials prompt.
//  - TS → JSX
//  - `<style jsx>` Next.js block moved to plain CSS in index.css (same
//    class names so the 3D arc behaviour is identical)
//  - Themed for the dental palette — cloud bg, ink text, sky-blue accents
//  - Quotes + portraits come from brand.testimonials for per-clinic edits

const TESTIMONIALS = brand.testimonials.items;

export default function Testimonials({ autoplay = brand.testimonials.autoplay }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [containerWidth, setContainerWidth] = useState(1200);

  const imageContainerRef = useRef(null);
  const autoplayIntervalRef = useRef(null);

  const length = useMemo(() => TESTIMONIALS.length, []);
  const active = TESTIMONIALS[activeIndex];

  useEffect(() => {
    function handleResize() {
      if (imageContainerRef.current) {
        setContainerWidth(imageContainerRef.current.offsetWidth);
      }
    }
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Autoplay every 5 s. Cancelled by any manual navigation.
  useEffect(() => {
    if (autoplay) {
      autoplayIntervalRef.current = setInterval(() => {
        setActiveIndex((prev) => (prev + 1) % length);
      }, 5000);
    }
    return () => {
      if (autoplayIntervalRef.current) clearInterval(autoplayIntervalRef.current);
    };
  }, [autoplay, length]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % length);
    if (autoplayIntervalRef.current) clearInterval(autoplayIntervalRef.current);
  }, [length]);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + length) % length);
    if (autoplayIntervalRef.current) clearInterval(autoplayIntervalRef.current);
  }, [length]);

  // Arrow-key nav while the section is on screen.
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [handleNext, handlePrev]);

  function calculateGap(width) {
    const minWidth = 1024;
    const maxWidth = 1456;
    const minGap = 60;
    const maxGap = 86;
    if (width <= minWidth) return minGap;
    if (width >= maxWidth)
      return Math.max(minGap, maxGap + 0.06018 * (width - maxWidth));
    return minGap + (maxGap - minGap) * ((width - minWidth) / (maxWidth - minWidth));
  }

  // 3D-arc positioning per image (active, left, right, hidden).
  function getImageStyle(index) {
    const gap = calculateGap(containerWidth);
    const maxStickUp = gap * 0.8;
    const isActive = index === activeIndex;
    const isLeft = (activeIndex - 1 + length) % length === index;
    const isRight = (activeIndex + 1) % length === index;
    if (isActive) {
      return {
        zIndex: 3,
        opacity: 1,
        pointerEvents: 'auto',
        transform: `translateX(0px) translateY(0px) scale(1) rotateY(0deg)`,
        transition: 'all 0.8s cubic-bezier(.4,2,.3,1)',
      };
    }
    if (isLeft) {
      return {
        zIndex: 2,
        opacity: 1,
        pointerEvents: 'auto',
        transform: `translateX(-${gap}px) translateY(-${maxStickUp}px) scale(0.85) rotateY(15deg)`,
        transition: 'all 0.8s cubic-bezier(.4,2,.3,1)',
      };
    }
    if (isRight) {
      return {
        zIndex: 2,
        opacity: 1,
        pointerEvents: 'auto',
        transform: `translateX(${gap}px) translateY(-${maxStickUp}px) scale(0.85) rotateY(-15deg)`,
        transition: 'all 0.8s cubic-bezier(.4,2,.3,1)',
      };
    }
    return {
      zIndex: 1,
      opacity: 0,
      pointerEvents: 'none',
      transition: 'all 0.8s cubic-bezier(.4,2,.3,1)',
    };
  }

  const quoteVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  };

  return (
    <section
      id="testimonials"
      className="relative py-24 md:py-32 bg-cloud dark:bg-ink overflow-hidden"
    >
      <div className="container mx-auto px-6 md:px-8 max-w-6xl">
        <div className="flex flex-col items-center gap-4 text-center max-w-[540px] mx-auto mb-12 md:mb-16">
          <Badge>{brand.testimonials.eyebrow}</Badge>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[0.95] tracking-tightest text-balance text-ink dark:text-cloud">
            {brand.testimonials.heading}{' '}
            <span className="text-skydeep">{brand.testimonials.italicHeading}</span>
          </h2>
        </div>

        <div className="testimonial-wrap">
          <div className="testimonial-grid">
            <div className="testimonial-image-rail" ref={imageContainerRef}>
              {TESTIMONIALS.map((t, index) => (
                <img
                  key={t.src}
                  src={t.src}
                  alt={t.name}
                  data-index={index}
                  style={getImageStyle(index)}
                />
              ))}
            </div>

            <div className="testimonial-side">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  variants={quoteVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                >
                  <h3 className="name font-display text-2xl md:text-[1.65rem] text-ink dark:text-cloud">
                    {active.name}
                  </h3>
                  <p className="designation text-ash dark:text-cloud/55 text-sm">
                    {active.designation}
                  </p>
                  <motion.p className="quote text-base md:text-lg text-ink/70 dark:text-cloud/75">

                    {active.quote.split(' ').map((word, i) => (
                      <motion.span
                        key={i}
                        initial={{ filter: 'blur(10px)', opacity: 0, y: 5 }}
                        animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.22,
                          ease: 'easeInOut',
                          delay: 0.025 * i,
                        }}
                        style={{ display: 'inline-block' }}
                      >
                        {word}&nbsp;
                      </motion.span>
                    ))}
                  </motion.p>
                </motion.div>
              </AnimatePresence>

              <div className="testimonial-arrows">
                <button
                  onClick={handlePrev}
                  aria-label="Previous testimonial"
                  className="bg-ink hover:bg-skydeep text-cloud dark:bg-cloud dark:hover:bg-skydeep dark:text-ink"
                >
                  <FaArrowLeft size={18} />
                </button>
                <button
                  onClick={handleNext}
                  aria-label="Next testimonial"
                  className="bg-ink hover:bg-skydeep text-cloud dark:bg-cloud dark:hover:bg-skydeep dark:text-ink"
                >
                  <FaArrowRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
