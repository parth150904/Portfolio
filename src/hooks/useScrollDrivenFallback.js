import { useEffect } from 'react';

const THRESHOLDS = Array.from({ length: 21 }, (_, index) => index / 20);

function supportsNativeViewTimeline() {
  return (
    typeof CSS !== 'undefined' &&
    typeof CSS.supports === 'function' &&
    CSS.supports('(animation-timeline: view()) and (animation-range: entry)')
  );
}

/**
 * Progressive-enhancement scroll reveal fallback for browsers without native CSS view() timelines.
 * Respects reduced-motion preferences and leaves modern browsers on compositor-only CSS timelines.
 */
export function useScrollDrivenFallback(containerRef, prefersReduced) {
  useEffect(() => {
    const container = containerRef.current;
    if (!container || typeof window === 'undefined') return undefined;

    const items = Array.from(container.querySelectorAll('[data-scroll-item="true"]'));
    if (!items.length) return undefined;

    const resetStyles = () => {
      items.forEach((item) => {
        item.style.opacity = '';
        item.style.translate = '';
        item.style.scale = '';
      });
    };

    if (prefersReduced || supportsNativeViewTimeline() || !window.IntersectionObserver) {
      resetStyles();
      return undefined;
    }

    const observer = new window.IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const ratio = entry.intersectionRatio;
          const lift = (1 - ratio) * 18;
          const scale = 0.96 + ratio * 0.04;
          entry.target.style.opacity = (0.72 + ratio * 0.28).toFixed(2);
          entry.target.style.translate = `0 ${lift.toFixed(1)}px`;
          entry.target.style.scale = scale.toFixed(3);
        });
      },
      { threshold: THRESHOLDS }
    );

    items.forEach((item) => observer.observe(item));

    return () => {
      observer.disconnect();
      resetStyles();
    };
  }, [containerRef, prefersReduced]);
}
