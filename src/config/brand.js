// ─────────────────────────────────────────────────────────────────────────
// brand.js — single source of truth for everything that changes per client.
//
// To rebrand this template for a new dental clinic: edit the values below,
// swap the hero image with their own tooth/clinic photo, save. Every
// component on the page reads from this object — nothing is hardcoded.
//
// Structural choices (palette, fonts, layout) live in tailwind.config and
// the components themselves — not here.
// ─────────────────────────────────────────────────────────────────────────

const brand = {
  // 1 ─── Identity ────────────────────────────────────────────────────────
  name: "bright.",
  // Single letter shown inside the round monogram in Nav + Footer.
  monogram: "b",
  // Browser tab + SEO title.
  pageTitle: "Bright — Smile bright.",

  // 2 ─── Hero ────────────────────────────────────────────────────────────
  hero: {
    // Top nav (lives inside the Hero — single full-screen viewport).
    nav: [
      { label: "HOME", href: "#" },
      { label: "ANATOMY", href: "#anatomy" },
      { label: "SERVICES", href: "#compare" },
      { label: "GALLERY", href: "#gallery" },
      { label: "CONTACT", href: "#footer" },
    ],
    // Small descriptive paragraph in the left column.
    mainText:
      "Gentle, modern dentistry from a team that treats your time and your teeth with equal care. Open six days a week, same-day emergencies welcome.",
    readMoreLink: "#",
    // Hero image — the placeholder image from the source prompt, hosted on
    // ImageKit. Swap with a clean 3D-rendered tooth (or any other clinic
    // imagery) when ready. AI-generated tooth renders from Gemini or
    // Midjourney work beautifully here; export at ~800 px wide on a
    // transparent or white background.
    imageSrc:
      "https://res.cloudinary.com/dxzt93qkk/image/upload/f_auto,q_auto/tooth_eesbur",
    imageAlt: "Hero image — placeholder",
    // Two short words that form the giant headline on the right.
    overlayText: { part1: "smile", part2: "bright." },
    // Footer-of-hero location line (bottom-right).
    locationText: "Chernihiv, Ukraine",
  },

  // 3 ─── Tooth-anatomy explode (scroll-tied video) ──────────────────────
  // Same ImageBitmap engine as aero/vex/vr — pre-bakes every frame of the
  // anatomy clip on mount, then paints the cached frame matching the user's
  // scroll position. Four cards fade in/out at staggered scroll ranges to
  // label the components as the tooth disassembles.
  anatomy: {
    eyebrow: "Anatomy · live reveal",
    heading: "A tooth,",
    italicHeading: "taken apart.",
    subtitle:
      "Scroll to peel the layers. Every part you see is something we work with, every appointment.",
    // Each card maps to a phase of the scroll. `range: [start, end]` is the
    // 0–1 progress window during which the card is on screen, faded in over
    // the first 30 %, held, then faded out over the last 30 %.
    cards: [
      {
        id: "enamel",
        eyebrow: "01 · Enamel",
        title: "The hardest substance in your body.",
        body: "A glassy translucent shell — 96 % mineral, harder than steel by weight. Once worn it does not grow back, which is why we obsess over how you brush.",
        metric: "96%",
        metricLabel: "mineral content",
        range: [0.1, 0.4],
        side: "left",
      },
      {
        id: "dentin",
        eyebrow: "02 · Dentin",
        title: "A million tiny tubules carry sensation.",
        body: "The warm ivory layer under the enamel. Roughly 30 000 microscopic tubules per square millimetre route hot, cold and pressure to the nerve below.",
        metric: "30k",
        metricLabel: "tubules / mm²",
        range: [0.3, 0.6],
        side: "right",
      },
      {
        id: "pulp",
        eyebrow: "03 · Pulp",
        title: "The living centre of the tooth.",
        body: "Soft tissue rich with nerves and blood vessels. When decay reaches here, you know — and so do we, with single-visit root-canal therapy under microscope.",
        metric: "1",
        metricLabel: "visit · root canal",
        range: [0.5, 0.78],
        side: "left",
      },
      {
        id: "root",
        eyebrow: "04 · Root",
        title: "Anchored by a paper-thin ligament.",
        body: "A periodontal ligament thinner than a sheet of paper holds the root to the jawbone, absorbing the 30 kg of force you generate biting a steak.",
        metric: "30 kg",
        metricLabel: "bite force",
        range: [0.7, 0.95],
        side: "right",
      },
    ],
  },

  // 4 ─── Before / After whitening reveal ─────────────────────────────────
  // Two-image drag slider, ported from the Auralis headphones template.
  // Bottom layer (afterSrc) is always visible — it's what the patient ends
  // up with. Top layer (beforeSrc) is clipped from the right as the user
  // drags, revealing the after-state.
  compare: {
    eyebrow: "Whitening · Real results",
    heading: "One session.",
    italicHeading: "Years of stains.",
    subtitle:
      "Drag the handle to see what a single in-clinic whitening session does to coffee, wine and time. No filters, no retouching.",
    beforeLabel: "Before",
    afterLabel: "After",
    beforeSrc:
      "https://res.cloudinary.com/dxzt93qkk/image/upload/f_auto,q_auto/teeth-before_lv3u4h",
    afterSrc:
      "https://res.cloudinary.com/dxzt93qkk/image/upload/f_auto,q_auto/teeth-after_ppp5fw",
  },

  // 5 ─── Gallery ─────────────────────────────────────────────────────────
  // Scroll-tied ZoomParallax: 7 images positioned around a sticky viewport
  // and zoomed at different scale factors (1→4, 1→5, 1→6, 1→8, 1→9) as the
  // user scrolls through a 300vh outer container. Image 0 is the centerpiece
  // — it ends up filling the viewport when the user reaches the end of the
  // scroll. Max 7 images per the source prompt.
  //
  // Alternating clinic / smile / clinic / smile so the gallery shows both
  // the room AND the people throughout the zoom.
  gallery: {
    eyebrow: "Our gallery",
    heading: "The room,",
    italicHeading: "and the smiles.",
    subtitle:
      "Inside the clinic, and the people who walk out lighter than they came in.",
    // Optional — if set, the centerpiece (index 0, the image that ends up
    // filling the viewport at the end of the scroll) is rendered as a
    // <video> instead of an <img>. Leave as `null` to use images[0] as a
    // still. Video should be silent, looping, ~5–10s, ~720p for performance.
    centerpieceVideo:
      "https://res.cloudinary.com/dxzt93qkk/video/upload/f_auto,q_auto/clinic_mhiaew.mp4",
    centerpiecePoster: null, // optional poster image shown while video loads
    images: [
      {
        src: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=1280&h=720&fit=crop&crop=entropy&auto=format&q=80",
        alt: "Modern dental treatment chair",
      },
      {
        src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&h=800&fit=crop&crop=entropy&auto=format&q=80",
        alt: "Patient smiling after treatment",
      },
      {
        src: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800&h=800&fit=crop&crop=entropy&auto=format&q=80",
        alt: "Bright clinic operatory",
      },
      {
        src: "https://res.cloudinary.com/dxzt93qkk/image/upload/f_auto,q_auto/1_mu6hgm",
        alt: "Confident bright smile",
      },
      {
        src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&h=800&fit=crop&crop=entropy&auto=format&q=80",
        alt: "Clean dental tools laid out",
      },
      {
        src: "https://res.cloudinary.com/dxzt93qkk/image/upload/f_auto,q_auto/2_svcidc",
        alt: "Happy patient outdoors",
      },
      {
        src: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=1280&h=720&fit=crop&crop=entropy&auto=format&q=80",
        alt: "Modern dental imaging equipment",
      },
    ],
  },

  // 6 ─── Testimonials (circular 3D-arc carousel) ─────────────────────────
  // The 3D-arc carousel from the prompt — three portraits arranged on a
  // perspective arc, only the center one in focus. Autoplay every 5 s, arrow
  // keys and side buttons navigate manually.
  testimonials: {
    eyebrow: "What patients say",
    heading: "Words from",
    italicHeading: "the chair.",
    autoplay: true,
    items: [
      {
        quote:
          "I haven't been to a dentist in twelve years. They didn't make me feel guilty about it — they just got to work, gently, and called me afterwards to check in.",
        name: "Olha Pavlenko",
        designation: "First-time patient",
        src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1200&auto=format&fit=crop",
      },
      {
        quote:
          "The whitening session genuinely transformed how I show up at work. Two coffees a day finally have a counter-balance. Worth every kopeck.",
        name: "Andriy Voloshyn",
        designation: "Whitening · in-clinic session",
        src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1200&auto=format&fit=crop",
      },
      {
        quote:
          "My eight-year-old asked to come back. That's all I needed to hear. The team makes the chair feel like a small adventure, not a punishment.",
        name: "Iryna Hladka",
        designation: "Mother of two regulars",
        src: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1200&auto=format&fit=crop",
      },
      {
        quote:
          "I came in for a single filling, left having booked the whole family. The honesty about what I needed (and what I didn't) is rare. Highly recommend.",
        name: "Maksym Shevchuk",
        designation: "Family of four · annual plan",
        src: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1200&auto=format&fit=crop",
      },
    ],
  },

  // 7 ─── Footer ──────────────────────────────────────────────────────────
  // Adapted from the Footer7 prompt — placeholder logo replaced with the
  // round `bright.` monogram, three menu sections re-themed for a dental
  // clinic, social URLs configurable per client.
  footer: {
    description:
      "A modern dental clinic in the heart of Chernihiv. Gentle, honest care from a team that treats your time and your teeth with equal respect.",
    sections: [
      {
        title: "Visit",
        links: [
          { name: "Find us", href: "#" },
          { name: "Hours", href: "#" },
          { name: "Book online", href: "#" },
          { name: "Emergency line", href: "tel:+380000000000" },
        ],
      },
      {
        title: "Care",
        links: [
          { name: "General check-up", href: "#anatomy" },
          { name: "Whitening", href: "#compare" },
          { name: "Implants", href: "#" },
          { name: "Orthodontics", href: "#" },
        ],
      },
      {
        title: "About",
        links: [
          { name: "The clinic", href: "#gallery" },
          { name: "The team", href: "#" },
          { name: "Pricing", href: "#" },
          { name: "Careers", href: "#" },
        ],
      },
    ],
    social: {
      instagram: "#",
      facebook: "#",
      twitter: "#",
    },
    copyright: "© 2026 Bright Dental. Chernihiv, Ukraine.",
    legalLinks: [
      { name: "Privacy", href: "#" },
      { name: "Terms", href: "#" },
      { name: "Cookies", href: "#" },
    ],
  },
};

export default brand;
