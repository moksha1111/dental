// Shared UI primitives. Every uppercase label on the page (section
// eyebrows, footer column titles, in-canvas tags) routes through these so
// any future style change cascades from one file.

export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

// Uppercase pill — used as section eyebrows ("Our gallery", "What patients
// say", etc.) and as in-canvas tags. One typographic spec, three variants
// for different backgrounds.
export function Badge({ variant = 'outline', className = '', children, ...rest }) {
  const base =
    'inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-medium uppercase tracking-wider';
  const variants = {
    // outline — light mist fill in light mode, night surface in dark mode
    outline:
      'border-line bg-mist text-ash ' +
      'dark:border-seam dark:bg-night dark:text-cloud/70',
    // solid — inverts on theme: dark pill in light, light pill in dark
    solid:
      'border-transparent bg-ink text-cloud ' +
      'dark:bg-cloud dark:text-ink',
    // sky — accent variant, currently only inside the BeforeAfter canvas
    sky:
      'border-sky/40 bg-sky/15 text-ink ' +
      'dark:border-sky/30 dark:bg-sky/20 dark:text-cloud',
  };
  return (
    <span className={cn(base, variants[variant], className)} {...rest}>
      {children}
    </span>
  );
}

// Small uppercase column-title used in the Footer. Same typographic spec
// as Badge so the footer's labels read as part of the same system, but no
// pill — just bare text.
export function SectionLabel({ className = '', children, ...rest }) {
  return (
    <h3
      className={cn(
        'text-[11px] font-medium uppercase tracking-wider text-ink dark:text-cloud',
        className
      )}
      {...rest}
    >
      {children}
    </h3>
  );
}
