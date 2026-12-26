import { useEffect, useRef } from 'react';

export default function useInView({ rootMargin = '0px 0px -15% 0px' } = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    const reveal = () => node.setAttribute('data-seen', 'true');

    if (typeof IntersectionObserver === 'undefined') {
      reveal();
      return undefined;
    }

    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      reveal();
      observer.disconnect();
    }, { rootMargin });
    observer.observe(node);
    return () => observer.disconnect();
  }, [rootMargin]);

  return ref;
}
