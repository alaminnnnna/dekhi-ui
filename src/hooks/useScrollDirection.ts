import { useEffect, useRef, useState } from 'react';

interface ScrollState {
  direction: 'up' | 'down';
  isAtTop: boolean;
}

export function useScrollDirection(threshold = 12): ScrollState {
  const [state, setState] = useState<ScrollState>({
    direction: 'up',
    isAtTop: true,
  });
  const lastYRef = useRef(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    lastYRef.current = window.scrollY;

    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const currentY = Math.max(0, window.scrollY);
        const delta = currentY - lastYRef.current;
        const isAtTop = currentY < 24;

        if (isAtTop) {
          setState((prev) =>
            prev.direction === 'up' && prev.isAtTop
              ? prev
              : { direction: 'up', isAtTop: true }
          );
          lastYRef.current = currentY;
        } else if (Math.abs(delta) >= threshold) {
          const nextDir = delta > 0 ? 'down' : 'up';
          setState((prev) =>
            prev.direction === nextDir && !prev.isAtTop
              ? prev
              : { direction: nextDir, isAtTop: false }
          );
          lastYRef.current = currentY;
        }
        ticking = false;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [threshold]);

  return state;
}
