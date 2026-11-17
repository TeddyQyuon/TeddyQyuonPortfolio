import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

// An invalid percent-encoded fragment must not prevent the page from rendering.
export function decodeHashId(hash) {
  try {
    return decodeURIComponent(hash.slice(1));
  } catch (error) {
    if (error instanceof URIError) return null;
    throw error;
  }
}

// Scrolls to #hash targets after navigation (retrying briefly for lazily
// rendered pages) and resets to the top on plain route changes.
export default function useScrollToHash() {
  const { pathname, search, hash, key } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return undefined;
    }
    const id = decodeHashId(hash);
    if (id === null) return undefined;
    // Keep previously shared Skills links working with the canonical fragment.
    if (id === 'stack' && pathname === '/') {
      navigate({ pathname, search, hash: '#skill' }, { replace: true });
      return undefined;
    }
    let frame = 0;
    let tries = 0;
    const attempt = () => {
      const el = document.getElementById(id);
      if (el) {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
        return;
      }
      if (tries++ < 30) frame = requestAnimationFrame(attempt);
    };
    attempt();
    return () => cancelAnimationFrame(frame);
  }, [pathname, search, hash, key, navigate]);
}
