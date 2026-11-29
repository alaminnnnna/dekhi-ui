import { Monitor, Moon, Sun } from 'lucide-react';
import { motion } from 'motion/react';
import { ThemePreference } from '../types/news';

interface ThemeSwitcherProps {
  preference: ThemePreference;
  onChange: (theme: ThemePreference) => void;
  variant?: 'segmented' | 'compact';
}

const OPTIONS: { id: ThemePreference; label: string; icon: typeof Sun }[] = [
  { id: 'light', label: 'Light', icon: Sun },
  { id: 'dark', label: 'Dark', icon: Moon },
  { id: 'system', label: 'System', icon: Monitor },
];

export function ThemeSwitcher({
  preference,
  onChange,
  variant = 'segmented',
}: ThemeSwitcherProps) {
  if (variant === 'compact') {
    const currentIndex = OPTIONS.findIndex((o) => o.id === preference);
    const nextOption = OPTIONS[(currentIndex + 1) % OPTIONS.length];
    const CurrentIcon = OPTIONS[Math.max(0, currentIndex)].icon;

    return (
      <motion.button
        type="button"
        whileTap={{ scale: 0.94 }}
        onClick={() => onChange(nextOption.id)}
        aria-label={`থিম পরিবর্তন করুন (বর্তমান: ${preference})`}
        title={`Theme: ${preference} (Click for ${nextOption.label})`}
        className="w-10 h-10 rounded-full flex items-center justify-center bg-[#f3f1eb] dark:bg-[#1b1f2b] text-[#0e111b] dark:text-[#f3f2ee] hover:bg-[#e7e4dc] dark:hover:bg-[#252a3a] transition-colors cursor-pointer shrink-0"
      >
        <CurrentIcon className="w-4 h-4" strokeWidth={1.9} />
      </motion.button>
    );
  }

  return (
    <div
      role="group"
      aria-label="থিম নির্বাচন"
      className="p-1 rounded-full bg-[#f3f1eb] dark:bg-[#1b1f2b] flex items-center gap-0.5 dekhi-hairline"
    >
      {OPTIONS.map((opt) => {
        const Icon = opt.icon;
        const isActive = preference === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => onChange(opt.id)}
            aria-pressed={isActive}
            className={`relative flex-1 min-h-[34px] px-2.5 py-1 rounded-full text-[11.5px] font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
              isActive
                ? 'text-white dark:text-[#0b0d12]'
                : 'text-[#5a6070] dark:text-[#a8aebc] hover:text-[#0e111b] dark:hover:text-white'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="theme-switcher-pill"
                transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                className="absolute inset-0 rounded-full bg-[#0e111b] dark:bg-[#f0c43e]"
                aria-hidden="true"
              />
            )}
            <Icon className="relative z-10 w-3.5 h-3.5 shrink-0" strokeWidth={2} />
            <span className="relative z-10">{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
