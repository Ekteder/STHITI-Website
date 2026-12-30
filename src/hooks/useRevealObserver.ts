import { useEffect } from 'react';

/**
 * Adds `js-ready` to <html> after hydration and observes `[data-reveal]` elements once.
 * Also immediately marks items already inside or above the viewport on mount/route change.
 */
export function useRevealObserver(routeKey: string) {
  useEffect(() => {
    document.documentElement.classList.add('js-ready');

    const targets = Array.from(
      document.querySelectorAll<HTMLElement>('[data-reveal]'),
    );
    if (targets.length === 0) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      for (const el of targets) {
        el.classList.add('is-in');
      }
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            observer.unobserve(entry.target);
          }
        }
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -64px 0px',
      },
    );

    const vh = window.innerHeight || 900;
    for (const el of targets) {
      const rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.96) {
        el.classList.add('is-in');
      } else {
        observer.observe(el);
      }
    }

    return () => {
      observer.disconnect();
    };
  }, [routeKey]);
}
