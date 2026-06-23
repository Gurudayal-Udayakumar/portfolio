import { useEffect, useRef, useState } from 'react';

/**
 * Tracks scroll progress through a "transition zone" element.
 * Returns a progress value from 0 (top of zone at viewport bottom)
 * to 1 (bottom of zone at viewport top).
 */
export function useTransitionZone() {
  const ref = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const handleScroll = () => {
      const rect = element.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Calculate how far through the element the viewport center is
      const elementTop = rect.top;
      const elementHeight = rect.height;

      // Progress: 0 when element top enters viewport bottom,
      //           1 when element bottom reaches viewport top
      const rawProgress = (windowHeight - elementTop) / (windowHeight + elementHeight);
      const clamped = Math.max(0, Math.min(1, rawProgress));

      setProgress(clamped);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return { ref, progress };
}
