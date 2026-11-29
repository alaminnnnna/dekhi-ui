import { AnimatePresence, motion } from 'motion/react';

interface BrandSplashProps {
  isVisible: boolean;
}

export function BrandSplash({ isVisible }: BrandSplashProps) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 bg-[#faf9f5] dark:bg-[#0b0d12] flex flex-col items-center justify-center px-6 pointer-events-none"
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center gap-3"
          >
            <div className="flex items-center gap-1.5 text-4xl font-bold tracking-tight text-[#0e111b] dark:text-[#f3f2ee]">
              <span>dekhi</span>
              <motion.span
                initial={{ scale: 0.4, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.12, duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="inline-block w-2.5 h-2.5 rounded-[3px] bg-[#ffdd00] dark:bg-[#f0c43e] translate-y-1.5"
              />
            </div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.16, duration: 0.25 }}
              className="text-xs font-medium text-[#5a6070] dark:text-[#a8aebc] tracking-wide"
            >
              স্টোরি ইন্টেলিজেন্স · ঢাকা সংস্করণ
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
