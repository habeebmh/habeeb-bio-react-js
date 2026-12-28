import { useEffect, useRef, useState } from 'react';

export default function useActiveRow() {
  const ref = useRef(null);
  const [active, setActive] = useState(null);

  useEffect(() => {
    const list = ref.current;
    if (!list || typeof IntersectionObserver === 'undefined') return undefined;
    const rows = [...list.children];
    const observer = new IntersectionObserver((entries) => {
      const reached = entries.filter((entry) => entry.isIntersecting).at(-1);
      if (reached) setActive(rows.indexOf(reached.target));
    }, { rootMargin: '-45% 0px -45% 0px' });
    rows.forEach((row) => observer.observe(row));
    return () => observer.disconnect();
  }, []);

  return [ref, active];
}
