import { useEffect, useRef, useState } from 'react';

export default function useActiveRow() {
  const ref = useRef(null);
  const [active, setActive] = useState(null);

  useEffect(() => {
    const list = ref.current;
    if (!list || typeof IntersectionObserver === 'undefined') return undefined;
    const rows = [...list.children];
    const wide = window.matchMedia?.('(min-width: 1024px)');
    let observer;
    const watch = () => {
      observer?.disconnect();
      observer = new IntersectionObserver((entries) => {
        const reached = entries.filter((entry) => entry.isIntersecting).at(-1);
        if (reached) setActive(rows.indexOf(reached.target));
      }, { rootMargin: !wide || wide.matches ? '-50% 0px -50% 0px' : '-25% 0px -75% 0px' });
      rows.forEach((row) => observer.observe(row));
    };
    watch();
    wide?.addEventListener('change', watch);
    return () => {
      wide?.removeEventListener('change', watch);
      observer.disconnect();
    };
  }, []);

  return [ref, active];
}
