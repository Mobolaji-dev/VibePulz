import { useEffect, useRef, useState } from 'react';

/**
 * Observes when a referenced element enters the viewport once, then unobserves it.
 * Falls back to visible immediately if IntersectionObserver is unsupported.
 */
export function useInView(options = {}) {
  const {
    threshold = 0.15,
    rootMargin = '0px 0px -8% 0px',
  } = options;

  const elementRef = useRef(null);
  const [hasEnteredView, setHasEnteredView] = useState(
    () => typeof IntersectionObserver === 'undefined'
  );

  useEffect(() => {
    if (hasEnteredView) {
      return;
    }

    const node = elementRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setHasEnteredView(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [hasEnteredView, threshold, rootMargin]);

  return [elementRef, hasEnteredView];
}
