import { useCallback, useState } from 'react';
import { flushSync } from 'react-dom';

const KEY = 'tq-theme';
const COLORS = { dark: '#101216', light: '#f5f7fa' };

// The initial theme is applied by public/theme-init.js before React mounts.
export default function useTheme() {
  const [theme, setTheme] = useState(
    () => document.documentElement.getAttribute('data-theme') || 'light',
  );

  const toggle = useCallback(() => {
    const apply = () => setTheme((current) => {
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      document.head.querySelector('meta[name="theme-color"]')?.setAttribute('content', COLORS[next]);
      try {
        localStorage.setItem(KEY, next);
      } catch {
        // Storage unavailable; the choice lasts for this page view only.
      }
      return next;
    });
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || typeof document.startViewTransition !== 'function') {
      apply();
      return;
    }
    document.startViewTransition(() => flushSync(apply));
  }, []);

  return { theme, toggle };
}
