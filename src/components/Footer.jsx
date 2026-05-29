import { FaInstagram, FaFacebook, FaTwitter } from 'react-icons/fa';
import brand from '../config/brand';
import { SectionLabel } from './ui/primitives';

// Adapted from the Footer7 prompt.
//  - Placeholder shadcnblocks logo replaced with the round `bright.` monogram
//    used in the nav, so the bottom of the page mirrors the top
//  - Three menu sections re-themed for a dental clinic (Visit / Care /
//    About) with anchors pointing back into the page where relevant
//  - Social URLs configurable per client via brand.footer.social

const SOCIAL_ICONS = [
  { key: 'instagram', Icon: FaInstagram, label: 'Instagram' },
  { key: 'facebook', Icon: FaFacebook, label: 'Facebook' },
  { key: 'twitter', Icon: FaTwitter, label: 'Twitter' },
];

export default function Footer() {
  const { footer, name, monogram } = brand;

  return (
    <footer
      id="footer"
      className="relative border-t border-line bg-mist dark:border-seam dark:bg-night scroll-mt-20"
    >
      <div className="container mx-auto max-w-6xl px-6 md:px-8 py-24 md:py-32">
        <div className="flex w-full flex-col justify-between gap-12 lg:flex-row lg:items-start lg:text-left">
          <div className="flex w-full max-w-md flex-col gap-6">
            {/* Brand block — matches the Nav monogram */}
            <a href="#" className="flex items-center gap-2">
              <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink text-cloud dark:bg-cloud dark:text-ink">
                <span className="font-display text-[16px] font-bold leading-none -mt-0.5">
                  {monogram || 'B'}
                </span>
              </span>
              <span className="font-display text-xl font-bold tracking-tight text-ink dark:text-cloud">
                {name}
              </span>
            </a>

            <p className="text-sm leading-relaxed text-ink/70 dark:text-cloud/70 max-w-sm">
              {footer.description}
            </p>

            <ul className="flex items-center gap-3 text-ink/70 dark:text-cloud/70">
              {SOCIAL_ICONS.map(({ key, Icon, label }) => (
                <li key={key}>
                  <a
                    href={footer.social[key] || '#'}
                    aria-label={label}
                    className="
                      inline-flex h-9 w-9 items-center justify-center rounded-full
                      border border-line hover:text-ink hover:border-ink
                      dark:border-seam dark:hover:text-cloud dark:hover:border-cloud
                      transition-colors
                    "
                  >
                    <Icon className="size-[18px]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 3-column link grid */}
          <div className="grid w-full max-w-2xl grid-cols-2 gap-8 md:grid-cols-3 lg:gap-16">
            {footer.sections.map((section) => (
              <div key={section.title}>
                <SectionLabel className="mb-4">{section.title}</SectionLabel>
                <ul className="space-y-3 text-sm text-ink/70 dark:text-cloud/70">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        className="hover:text-ink dark:hover:text-cloud transition-colors"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-line dark:border-seam pt-8 text-[12px] text-ash dark:text-cloud/55 md:flex-row md:items-center">
          <p>{footer.copyright}</p>
          <ul className="flex flex-wrap gap-6">
            {footer.legalLinks.map((l) => (
              <li key={l.name}>
                <a
                  href={l.href}
                  className="hover:text-ink dark:hover:text-cloud transition-colors"
                >
                  {l.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
