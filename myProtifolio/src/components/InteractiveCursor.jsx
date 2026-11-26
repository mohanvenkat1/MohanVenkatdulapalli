import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks/useSystemCapabilities';

/**
 * Optional futuristic desktop cursor.
 * Automatically disabled on touch/coarse-pointer devices and when prefers-reduced-motion is set.
 * Never hides the native cursor unless custom cursor is verified active.
 */
export function InteractiveCursor() {
  const reducedMotion = useReducedMotion();
  const finePointer =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(pointer: fine)').matches;

  const enabled = !reducedMotion && finePointer;
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    if (!enabled) return;

    document.body.classList.add('custom-cursor-active');

    const pos = { x: -100, y: -100 };
    const ring = { x: -100, y: -100 };
    let rafId;

    const onMove = (e) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.left = `${pos.x}px`;
        dotRef.current.style.top = `${pos.y}px`;
      }
    };

    const onOver = (e) => {
      const interactive = e.target.closest('a, button, input, textarea, [role="button"]');
      if (interactive) {
        ringRef.current?.classList.add('is-hovering');
      } else {
        ringRef.current?.classList.remove('is-hovering');
      }
    };

    const tick = () => {
      ring.x += (pos.x - ring.x) * 0.16;
      ring.y += (pos.y - ring.y) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.left = `${ring.x}px`;
        ringRef.current.style.top = `${ring.y}px`;
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseover', onOver, { passive: true });

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div ref={dotRef} className="dragon-cursor-dot" aria-hidden="true" />
      <div ref={ringRef} className="dragon-cursor-ring" aria-hidden="true" />
    </>
  );
}
