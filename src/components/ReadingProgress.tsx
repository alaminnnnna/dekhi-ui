import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';

export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    return scrollYProgress.on('change', (latest) => {
      setPercent(Math.min(100, Math.max(0, Math.round(latest * 100))));
    });
  }, [scrollYProgress]);

  return (
    <div
      className="fixed top-0 left-0 right-0 z-50 h-[3px] bg-black/[0.06] dark:bg-white/[0.08] pointer-events-none"
      role="progressbar"
      aria-label="পড়ার অগ্রগতি"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
    >
      <motion.div
        style={{ scaleX, transformOrigin: '0% 50%' }}
        className="h-full w-full bg-[#ffdd00] dark:bg-[#f0c43e] border-b border-black/20 dark:border-transparent"
      />
    </div>
  );
}
