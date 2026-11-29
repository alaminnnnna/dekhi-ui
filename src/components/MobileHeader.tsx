import { Search } from 'lucide-react';
import { motion } from 'motion/react';
import { ThemePreference } from '../types/news';
import { ThemeSwitcher } from './ThemeSwitcher';

interface MobileHeaderProps {
  onNavigateHome: () => void;
  onOpenSearch: () => void;
  themePreference: ThemePreference;
  onChangeTheme: (theme: ThemePreference) => void;
}

export function MobileHeader({
  onNavigateHome,
  onOpenSearch,
  themePreference,
  onChangeTheme,
}: MobileHeaderProps) {
  return (
    <header className="md:hidden sticky top-0 z-30 h-14 bg-[#faf9f5]/88 dark:bg-[#0b0d12]/88 backdrop-blur-xl border-b border-black/[0.08] dark:border-white/[0.08]">
      <div className="px-4 h-full flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onNavigateHome}
          className="text-[22px] font-bold tracking-tight text-[#0e111b] dark:text-[#f3f2ee] flex items-center gap-1 cursor-pointer whitespace-nowrap"
          aria-label="dekhi Home"
        >
          <span>dekhi</span>
          <span
            className="inline-block w-2 h-2 rounded-[2px] bg-[#ffdd00] dark:bg-[#f0c43e] translate-y-[2.5px]"
            aria-hidden="true"
          />
        </button>

        <div className="flex items-center gap-2 shrink-0">
          <ThemeSwitcher
            preference={themePreference}
            onChange={onChangeTheme}
            variant="compact"
          />

          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            onClick={onOpenSearch}
            aria-label="সংবাদ খুঁজুন"
            className="w-10 h-10 rounded-full flex items-center justify-center bg-[#f3f1eb] dark:bg-[#1b1f2b] text-[#0e111b] dark:text-[#f3f2ee] hover:bg-[#e7e4dc] dark:hover:bg-[#252a3a] transition-colors cursor-pointer"
          >
            <Search className="w-[18px] h-[18px]" strokeWidth={2} />
          </motion.button>
        </div>
      </div>
    </header>
  );
}
