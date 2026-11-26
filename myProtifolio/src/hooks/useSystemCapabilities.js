import { useState, useEffect } from 'react';

export function useReducedMotion() {
  const [prefersReduced, setPrefersReduced] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (event) => setPrefersReduced(event.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  return prefersReduced;
}

export function useDeviceCapabilities() {
  const [caps, setCaps] = useState(() => {
    if (typeof window === 'undefined') {
      return { isMobile: false, isTouch: false, dpr: 1.5, particleCount: 280 };
    }
    const isMobile = window.innerWidth < 768;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    return {
      isMobile,
      isTouch,
      dpr: isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 2),
      particleCount: isMobile ? 120 : 320,
    };
  });

  useEffect(() => {
    const onResize = () => {
      const isMobile = window.innerWidth < 768;
      const isTouch = window.matchMedia('(pointer: coarse)').matches;
      setCaps({
        isMobile,
        isTouch,
        dpr: isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 2),
        particleCount: isMobile ? 120 : 320,
      });
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return caps;
}
