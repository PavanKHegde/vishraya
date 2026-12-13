import { useEffect, useState } from 'react';

/** True once the window has scrolled further than `offset` pixels. */
export default function useScrolledPast(offset) {
  const [past, setPast] = useState(false);

  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > offset);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [offset]);

  return past;
}
