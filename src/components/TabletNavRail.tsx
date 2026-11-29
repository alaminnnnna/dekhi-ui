import { motion } from 'motion/react';
import { Bookmark, Compass, Home, LayoutGrid, Search } from 'lucide-react';
import { NavTab, ThemePreference } from '../types/news';
import { ThemeSwitcher } from './ThemeSwitcher';

interface TabletNavRailProps {
  activeTab: NavTab;
  onNavigate: (tab: NavTab) => void;
  onOpenSearch: () => void;
  savedCount: number;
  themePreference: ThemePreference;
  onChangeTheme: (theme: ThemePreference) => void;
}

const RAIL_ITEMS: { id: NavTab; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'discover', label: 'Discover', icon: Compass },
  { id: 'categories', label: 'Topics', icon: LayoutGrid },
  { id: 'saved', label: 'Saved', icon: Bookmark },
];

export function TabletNavRail({
  activeTab,
  onNavigate,
  onOpenSearch,
  savedCount,
  themePreference,
  onChangeTheme,
}: TabletNavRailProps) {
  return (
    <aside
      aria-label="ট্যাবলেট নেভিগেশন রেল"
      className="hidden md:flex lg:hidden flex-col items-center justify-between sticky top-0 h-screen w-[80px] shrink-0 py-5 px-2 border-r border-black/[0.08] dark:border-white/[0.09] bg-[#faf9f5] dark:bg-[#0b0d12] select-none"
    >
      <div className="flex flex-col items-center gap-6 w-full">
        {/* Compact Brand */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="text-lg font-bold tracking-tight text-[#0e111b] dark:text-[#f3f2ee] flex items-center gap-0.5 cursor-pointer py-1"
          aria-label="dekhi Home"
        >
          <span>dekhi</span>
          <span
            className="w-1.5 h-1.5 rounded-[1.5px] bg-[#ffdd00] dark:bg-[#f0c43e] translate-y-[3px]"
            aria-hidden="true"
          />
        </button>

        {/* Search Icon Button */}
        <button
          type="button"
          onClick={onOpenSearch}
          aria-label="সংবাদ খুঁজুন"
          className="w-11 h-11 rounded-2xl bg-white dark:bg-[#13161f] dekhi-hairline flex items-center justify-center text-[#0e111b] dark:text-[#f3f2ee] hover:bg-[#f3f1eb] dark:hover:bg-[#1b1f2b] transition-colors cursor-pointer"
        >
          <Search className="w-[18px] h-[18px]" strokeWidth={1.9} />
        </button>

        {/* Vertical Rail Items */}
        <nav aria-label="ট্যাবলেট বিভাগ" className="flex flex-col items-center gap-2 w-full">
          {RAIL_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative w-full py-2.5 rounded-2xl flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#0e111b] dark:text-[#0b0d12]'
                    : 'text-[#5a6070] dark:text-[#a8aebc] hover:text-[#0e111b] dark:hover:text-[#f3f2ee]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="tablet-rail-pill"
                    transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                    className="absolute inset-0 rounded-2xl bg-[#ffdd00] dark:bg-[#f0c43e]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10 flex items-center justify-center">
                  <Icon className="w-5 h-5" strokeWidth={isActive ? 2.2 : 1.8} />
                  {item.id === 'saved' && savedCount > 0 && (
                    <span
                      className={`absolute -top-1.5 -right-2.5 min-w-[15px] h-[15px] px-1 rounded-full text-[9px] font-bold tabular-nums flex items-center justify-center ${
                        isActive
                          ? 'bg-[#0e111b] text-white'
                          : 'bg-[#0e111b] dark:bg-[#f0c43e] text-white dark:text-[#0b0d12]'
                      }`}
                    >
                      {savedCount}
                    </span>
                  )}
                </span>
                <span className="relative z-10 text-[10.5px] font-semibold tracking-tight">
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Theme Toggle */}
      <ThemeSwitcher
        preference={themePreference}
        onChange={onChangeTheme}
        variant="compact"
      />
    </aside>
  );
}
