import { useEffect, useState, useRef } from 'react';

interface IntersectionObserverHookArgs {
  root?: Element | null;
  rootMargin?: string;
  threshold?: number | number[];
}

export const useIntersectionObserver = (
  { root = null, rootMargin = '0px', threshold = 0 } : IntersectionObserverHookArgs
) => {
  const [entry, setEntry] = useState<IntersectionObserverEntry | null>(null);
  const observer = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    if (observer.current) observer.current.disconnect();

    observer.current = new IntersectionObserver(
      ([entry]) => setEntry(entry),
      { root, rootMargin, threshold }
    );

    const { current: currentObserver } = observer;
    if (currentObserver && entry && entry.target) currentObserver.observe(entry.target);

    return () => currentObserver.disconnect();
  }, [root, rootMargin, threshold]);

  return entry;
};