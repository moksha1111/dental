import { motion } from 'framer-motion';
import { Facebook, Instagram, Twitter, Phone, Sun, Moon } from 'lucide-react';
import brand from '../config/brand';
import useTheme from '../hooks/useTheme';

// Adapted from the minimalist-hero prompt.
//
//  - TS interfaces dropped (JSX)
//  - Original yellow circle swapped for a soft sky-blue tone (yellow on a
//    dental marketing page works against the "bright white teeth" message)
//  - All copy + nav links + image driven by src/config/brand.js
//  - Sun/moon dark-mode toggle inserted into the header alongside the nav
//    (light is the default — first-time visitors land in light)

const SOCIAL_LINKS = [
  { Icon: Phone, href: 'tel:+380000000000', label: 'Call' },
  { Icon: Instagram, href: '#', label: 'Instagram' },
  { Icon: Facebook, href: '#', label: 'Facebook' },
  { Icon: Twitter, href: '#', label: 'Twitter' },
];

function NavLink({ href, children }) {
  return (
    <a
      href={href}
      className="text-[12px] font-medium tracking-wider transition-colors text-ink/55 hover:text-ink dark:text-cloud/55 dark:hover:text-cloud"
    >
      {children}
    </a>
  );
}

function SocialIcon({ href, Icon, label }) {
  return (
    <a
      href={href}
      aria-label={label}
      className="transition-colors text-ink/55 hover:text-ink dark:text-cloud/55 dark:hover:text-cloud"
    >
      <Icon className="h-[18px] w-[18px]" strokeWidth={1.6} />
    </a>
  );
}

function ThemeToggle({ isDark, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-pressed={isDark}
      className="
        relative inline-flex h-9 w-9 items-center justify-center rounded-full
        border border-line text-ink/55 hover:text-ink hover:bg-mist
        dark:border-seam dark:text-cloud/55 dark:hover:text-cloud dark:hover:bg-night
        transition-colors duration-200
      "
    >
      <Sun
        className={
          'h-[15px] w-[15px] absolute transition-all duration-300 ' +
          (isDark
            ? 'opacity-0 -rotate-90 scale-50'
            : 'opacity-100 rotate-0 scale-100')
        }
        aria-hidden
      />
      <Moon
        className={
          'h-[15px] w-[15px] absolute transition-all duration-300 ' +
          (isDark
            ? 'opacity-100 rotate-0 scale-100'
            : 'opacity-0 rotate-90 scale-50')
        }
        aria-hidden
      />
    </button>
  );
}

export default function Hero() {
  const { hero, name } = brand;
  const { isDark, toggle } = useTheme();

  return (
    <section
      className="
        relative flex min-h-screen w-full flex-col items-center justify-between
        overflow-hidden bg-cloud dark:bg-ink
        p-6 md:p-10 lg:p-12
      "
    >
      {/* ─── Header (logo + nav + theme toggle) ──────────────────────── */}
      <header className="z-30 flex w-full max-w-7xl items-center justify-between">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="font-display text-xl font-bold tracking-tight text-ink dark:text-cloud"
        >
          {name}
        </motion.div>

        <div className="hidden items-center space-x-8 md:flex">
          {hero.nav.map((link) => (
            <NavLink key={link.label} href={link.href}>
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle isDark={isDark} onToggle={toggle} />
          {/* Mobile hamburger — pure CSS lines */}
          <motion.button
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col space-y-1.5 md:hidden"
            aria-label="Open menu"
          >
            <span className="block h-0.5 w-6 bg-ink dark:bg-cloud" />
            <span className="block h-0.5 w-6 bg-ink dark:bg-cloud" />
            <span className="block h-0.5 w-5 bg-ink dark:bg-cloud" />
          </motion.button>
        </div>
      </header>

      {/* ─── Main 3-column grid ──────────────────────────────────────── */}
      <div className="relative grid w-full max-w-7xl flex-grow grid-cols-1 items-center md:grid-cols-3">
        {/* Left: blurb + read-more */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="z-20 order-2 md:order-1 text-center md:text-left"
        >
          <p className="mx-auto max-w-xs text-sm leading-relaxed text-ink/70 dark:text-cloud/70 md:mx-0">
            {hero.mainText}
          </p>
          <a
            href={hero.readMoreLink}
            className="mt-4 inline-block text-sm font-medium text-ink dark:text-cloud underline underline-offset-4 decoration-from-font"
          >
            Read more
          </a>
        </motion.div>

        {/* Center: sky-blue disc behind the tooth image */}
        <div className="relative order-1 md:order-2 flex h-full items-center justify-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="
              absolute z-0 h-[300px] w-[300px] rounded-full bg-sky
              md:h-[400px] md:w-[400px] lg:h-[500px] lg:w-[500px]
            "
          />
          <motion.img
            src={hero.imageSrc}
            alt={hero.imageAlt}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
            // `object-contain` keeps the whole tooth visible. `shrink-0`
            // prevents the flex parent from squeezing it below the
            // declared `w-*`. Tune size via the `w-*` values below.
            className="
              relative z-10 h-auto object-contain shrink-0
              w-80 sm:w-96 md:w-[26rem] lg:w-[34rem] xl:w-[40rem]
            "
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src =
                'https://placehold.co/600x800/a4d8e8/0a1929?text=Tooth';
            }}
          />
        </div>

        {/* Right: giant 2-line overlay headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="z-20 order-3 flex items-center justify-center text-center md:justify-start"
        >
          <h1 className="font-display text-6xl font-extrabold leading-[0.95] tracking-tightest text-ink dark:text-cloud md:text-7xl lg:text-8xl xl:text-9xl">
            {hero.overlayText.part1}
            <br />
            {hero.overlayText.part2}
          </h1>
        </motion.div>
      </div>

      {/* ─── Footer (socials + location) ─────────────────────────────── */}
      <footer className="z-30 flex w-full max-w-7xl items-center justify-between">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.2 }}
          className="flex items-center space-x-5"
        >
          {SOCIAL_LINKS.map((link) => (
            <SocialIcon key={link.label} {...link} />
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.3 }}
          className="text-[13px] font-medium text-ink/70 dark:text-cloud/70"
        >
          {hero.locationText}
        </motion.div>
      </footer>
    </section>
  );
}
