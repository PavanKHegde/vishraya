import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

const HASH_WAIT_MS = 3000;

/**
 * On route change: scrolls to the top (or to the #hash target once it renders —
 * pages are lazy-loaded) and moves focus to <main> so keyboard and screen-reader
 * users start at the new page's content.
 */
export default function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  const lastPath = useRef(null);

  useEffect(() => {
    const firstLoad = lastPath.current === null;
    const samePage = lastPath.current === pathname;
    lastPath.current = pathname;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!samePage && !firstLoad) {
      document.getElementById('main')?.focus({ preventScroll: true });
    }

    if (!hash) {
      if (!samePage) window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      return undefined;
    }

    // The target may not exist yet while the page chunk loads, so poll briefly.
    const id = decodeURIComponent(hash.slice(1));
    const started = performance.now();
    let frame;
    const tryScroll = () => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: samePage && !reduce ? 'smooth' : 'instant', block: 'start' });
      } else if (performance.now() - started < HASH_WAIT_MS) {
        frame = requestAnimationFrame(tryScroll);
      } else if (!samePage) {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      }
    };
    tryScroll();
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash, key]);

  return null;
}
