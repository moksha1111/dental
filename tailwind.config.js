/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  // Class-strategy dark mode — useTheme adds/removes `.dark` on <html>,
  // every `dark:` variant activates when the class is present.
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Dental clinic palette — clean, calm, premium.
        cloud: '#ffffff',
        mist: '#fafbfc',
        ink: '#0a1929',
        ash: '#5b6675',
        line: '#e4e8ee',
        // Dark-mode surface + border. `night` is a touch lighter than `ink`
        // so cards/panels read as elevated against the page background;
        // `seam` is the subtle dark-mode border that replaces `line`.
        night: '#142436',
        seam: '#1f2f44',
        // Soft sky-blue accent — the circle backdrop behind the tooth image.
        sky: '#a4d8e8',
        skydeep: '#7ec5db',
      },
      letterSpacing: {
        tightest: '-0.045em',
        wider: '0.16em',
      },
      // Three shadow tokens — every elevated surface on the page pulls from
      // this scale instead of one-off boxShadow values.
      boxShadow: {
        card: '0 1px 2px rgba(10,25,41,0.04), 0 8px 24px -12px rgba(10,25,41,0.08)',
        elevated:
          '0 2px 4px rgba(10,25,41,0.05), 0 24px 60px -24px rgba(10,25,41,0.14)',
        glass: '0 8px 24px -12px rgba(10,25,41,0.08)',
      },
    },
  },
  plugins: [],
};
