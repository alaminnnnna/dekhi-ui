import { AnimatePresence, motion } from 'motion/react';
import { Bookmark, Compass, Home, LayoutGrid } from 'lucide-react';
import { NavTab } from '../types/news';

interface FloatingNavigationProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  savedCount: number;
  isHidden?: boolean;
}

const TABS: {
  id: NavTab;
  label: string;
  icon: typeof Home;
}[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'discover', label: 'Discover', icon: Compass },
  { id: 'categories', label: 'Categories', icon: LayoutGrid },
  { id: 'saved', label: 'Saved', icon: Bookmark },
];

export function FloatingNavigation({
  activeTab,
  onSelectTab,
  savedCount,
  isHidden = false,
}: FloatingNavigationProps) {
  return (
    <motion.nav
      aria-label="মোবাইল নেভিগেশন বার"
      initial={{ y: 24, opacity: 0 }}
      animate={{
        y: isHidden ? 92 : 0,
        opacity: isHidden ? 0 : 1,
      }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="md:hidden fixed bottom-3.5 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-24px)] max-w-[390px] pb-[env(safe-area-inset-bottom)] pointer-events-none"
    >
      <div
        className={`rounded-full bg-white/86 dark:bg-[#151823]/88 backdrop-blur-2xl p-1 border border-black/[0.08] dark:border-white/[0.11] dekhi-float-shadow flex items-center justify-between gap-0.5 ${
          isHidden ? 'pointer-events-none' : 'pointer-events-auto'
        }`}
      >
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          const isSavedTab = tab.id === 'saved';

          return (
            <motion.button
              key={tab.id}
              type="button"
              whileTap={{ scale: 0.94 }}
              onClick={() => onSelectTab(tab.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex-1 min-h-[44px] px-2 py-1.5 rounded-full flex items-center justify-center gap-1.5 transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                isActive
                  ? 'text-white dark:text-[#0b0d12]'
                  : 'text-[#5a6070] dark:text-[#a8aebc] hover:text-[#0e111b] dark:hover:text-white'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="floating-ios-pill"
                  transition={{
                    type: 'spring',
                    stiffness: 460,
                    damping: 35,
                    mass: 0.8,
                  }}
                  className="absolute inset-0 rounded-full bg-[#0e111b] dark:bg-[#f0c43e] shadow-[0_2px_8px_rgba(0,0,0,0.2)]"
                  aria-hidden="true"
                />
              )}

              <span className="relative z-10 flex items-center gap-1.5">
                <motion.span
                  animate={{ scale: isActive ? 1.05 : 1 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="relative flex items-center justify-center"
                >
                  <Icon
                    className={`w-[17px] h-[17px] transition-colors duration-150 ${
                      isActive
                        ? 'text-[#ffdd00] dark:text-[#0b0d12]'
                        : 'text-current'
                    }`}
                    strokeWidth={isActive ? 2.2 : 1.8}
                  />
                  {isSavedTab && savedCount > 0 && (
                    <AnimatePresence>
                      <motion.span
                        key={savedCount}
                        initial={{ scale: 0.7, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.7, opacity: 0 }}
                        transition={{ duration: 0.15 }}
                        className={`absolute -top-1.5 -right-2 min-w-[14px] h-[14px] px-0.5 rounded-full text-[9px] font-bold tabular-nums leading-none flex items-center justify-center ${
                          isActive
                            ? 'bg-[#ffdd00] dark:bg-[#0b0d12] text-[#0e111b] dark:text-[#f0c43e]'
                            : 'bg-[#0e111b] dark:bg-[#f0c43e] text-white dark:text-[#0b0d12]'
                        }`}
                      >
                        {savedCount}
                      </motion.span>
                    </AnimatePresence>
                  )}
                </motion.span>
                <span className="text-[12px] font-medium tracking-tight">
                  {tab.label}
                </span>
              </span>
            </motion.button>
          );
        })}
      </div>
    </motion.nav>
  );
}
