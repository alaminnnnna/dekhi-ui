import { motion } from 'motion/react';

interface CategoryPillProps {
  label: string;
  isActive: boolean;
  onClick: () => void;
  count?: number;
}

export function CategoryPill({ label, isActive, onClick, count }: CategoryPillProps) {
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.96 }}
      onClick={onClick}
      aria-pressed={isActive}
      className={`relative inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-full text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
        isActive
          ? 'bg-[#0e111b] dark:bg-[#f0c43e] text-white dark:text-[#0b0d12] shadow-sm'
          : 'bg-white dark:bg-[#13161f] text-[#5a6070] dark:text-[#a8aebc] hover:text-[#0e111b] dark:hover:text-[#f3f2ee] hover:bg-[#f3f1eb] dark:hover:bg-[#1b1f2b] dekhi-hairline'
      }`}
    >
      {isActive && (
        <span
          className="w-1.5 h-1.5 rounded-full bg-[#ffdd00] dark:bg-[#0b0d12] shrink-0"
          aria-hidden="true"
        />
      )}
      <span>{label}</span>
      {typeof count === 'number' && (
        <span
          className={`text-[11px] tabular-nums ${
            isActive
              ? 'text-white/75 dark:text-[#0b0d12]/75'
              : 'text-[#8b91a0] dark:text-[#767d8d]'
          }`}
        >
          {count}
        </span>
      )}
    </motion.button>
  );
}
