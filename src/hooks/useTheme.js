import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'bright-theme';

// Reads the theme from <html>'s class on mount (the inline script in
// index.html already set it before paint, so this never causes a flash),
// then exposes a toggle that flips both the DOM class and localStorage.
export default function useTheme() {
  const [theme, setTheme] = useState(() => {
    if (typeof document === 'undefined') return 'light';
    return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
  });

  useEffect(() => {
    const html = document.documentElement;
    if (theme === 'dark') html.classList.add('dark');
    else html.classList.remove('dark');
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch (_) {
      // localStorage might be disabled — theme still works for the session,
      // just won't survive a reload.
    }
  }, [theme]);

  const toggle = useCallback(() => {
    setTheme((t) => (t === 'dark' ? 'light' : 'dark'));
  }, []);

  return { theme, toggle, isDark: theme === 'dark' };
}
