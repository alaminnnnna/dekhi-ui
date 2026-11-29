import { motion } from 'motion/react';
import {
  Bookmark,
  Compass,
  Home,
  Layers,
  LayoutGrid,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Vibrate,
} from 'lucide-react';
import { NavTab, ThemePreference } from '../types/news';
import { StoryIntelligence } from '../types/story';
import { ThemeSwitcher } from './ThemeSwitcher';
import { isHapticsSupported } from '../utils/haptics';

interface DesktopSidebarProps {
  activeTab: NavTab;
  activeStoryId?: string;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  onNavigate: (tab: NavTab) => void;
  onOpenSearch: () => void;
  onOpenStory: (storyId: string) => void;
  stories: StoryIntelligence[];
  savedCount: number;
  themePreference: ThemePreference;
  onChangeTheme: (theme: ThemePreference) => void;
  hapticsEnabled: boolean;
  onToggleHaptics: () => void;
}

const NAV_ITEMS: { id: NavTab; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'discover', label: 'Discover', icon: Compass },
  { id: 'categories', label: 'Categories', icon: LayoutGrid },
  { id: 'saved', label: 'Saved', icon: Bookmark },
];

export function DesktopSidebar({
  activeTab,
  activeStoryId,
  isCollapsed,
  onToggleCollapse,
  onNavigate,
  onOpenSearch,
  onOpenStory,
  stories,
  savedCount,
  themePreference,
  onChangeTheme,
  hapticsEnabled,
  onToggleHaptics,
}: DesktopSidebarProps) {
  const showHapticsControl = isHapticsSupported();

  return (
    <aside
      aria-label="ডেস্কটপ এডিটোরিয়াল নেভিগেশন"
      className={`hidden lg:flex flex-col justify-between sticky top-0 h-screen shrink-0 border-r border-black/[0.08] dark:border-white/[0.09] bg-[#faf9f5] dark:bg-[#0b0d12] transition-[width] duration-250 ease-out select-none ${
        isCollapsed ? 'w-[78px] px-3 py-5' : 'w-[264px] px-4 py-6'
      }`}
    >
      {/* Top Section: Brand, Search, Main Navigation */}
      <div className="space-y-6">
        {/* Brand Row */}
        <div
          className={`flex items-center ${
            isCollapsed ? 'justify-center flex-col gap-3' : 'justify-between px-2'
          }`}
        >
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex items-center gap-1.5 text-[24px] font-bold tracking-tight text-[#0e111b] dark:text-[#f3f2ee] cursor-pointer whitespace-nowrap"
            aria-label="dekhi Home"
          >
            <span>{isCollapsed ? 'd' : 'dekhi'}</span>
            <span
              className="inline-block w-2 h-2 rounded-[2px] bg-[#ffdd00] dark:bg-[#f0c43e] translate-y-[3px]"
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label={isCollapsed ? 'সাইডবার প্রসারিত করুন' : 'সাইডবার সংকুচিত করুন'}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-[#5a6070] dark:text-[#a8aebc] hover:text-[#0e111b] dark:hover:text-white hover:bg-black/[0.05] dark:hover:bg-white/[0.06] transition-colors cursor-pointer"
          >
            {isCollapsed ? (
              <PanelLeftOpen className="w-4 h-4" />
            ) : (
              <PanelLeftClose className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* Search Entry */}
        <button
          type="button"
          onClick={onOpenSearch}
          aria-label="সংবাদ খুঁজুন"
          className={`w-full min-h-[42px] rounded-xl bg-white dark:bg-[#13161f] dekhi-hairline flex items-center transition-colors hover:bg-[#f3f1eb] dark:hover:bg-[#1b1f2b] cursor-pointer ${
            isCollapsed ? 'justify-center px-0' : 'justify-between px-3.5'
          }`}
        >
          <span className="flex items-center gap-2.5 text-[13px] font-medium text-[#5a6070] dark:text-[#a8aebc]">
            <Search className="w-4 h-4 shrink-0" strokeWidth={1.9} />
            {!isCollapsed && <span>সংবাদ খুঁজুন</span>}
          </span>
          {!isCollapsed && (
            <kbd className="text-[11px] text-[#8b91a0] dark:text-[#767d8d] font-normal">
              ⌘K
            </kbd>
          )}
        </button>

        {/* Primary Navigation Links */}
        <nav aria-label="মূল মেনু" className="space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id && !activeStoryId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                title={isCollapsed ? item.label : undefined}
                aria-current={isActive ? 'page' : undefined}
                className={`relative w-full min-h-[42px] rounded-xl flex items-center transition-colors cursor-pointer ${
                  isCollapsed ? 'justify-center px-0' : 'justify-between px-3.5'
                } ${
                  isActive
                    ? 'text-[#0e111b] dark:text-[#0b0d12]'
                    : 'text-[#5a6070] dark:text-[#a8aebc] hover:text-[#0e111b] dark:hover:text-[#f3f2ee] hover:bg-black/[0.04] dark:hover:bg-white/[0.04]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="desktop-sidebar-pill"
                    transition={{ type: 'spring', stiffness: 440, damping: 35 }}
                    className="absolute inset-0 rounded-xl bg-[#ffdd00] dark:bg-[#f0c43e]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10 flex items-center gap-3 text-[13.5px] font-semibold">
                  <Icon className="w-[18px] h-[18px] shrink-0" strokeWidth={isActive ? 2.2 : 1.8} />
                  {!isCollapsed && <span>{item.label}</span>}
                </span>
                {!isCollapsed && item.id === 'saved' && savedCount > 0 && (
                  <span
                    className={`relative z-10 text-[11px] font-semibold tabular-nums px-2 py-0.5 rounded-full ${
                      isActive
                        ? 'bg-black/12 text-[#0e111b]'
                        : 'bg-black/[0.06] dark:bg-white/[0.08] text-[#0e111b] dark:text-[#f3f2ee]'
                    }`}
                  >
                    {savedCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Research Workspace: Developing Story Intelligence */}
        {!isCollapsed && (
          <div className="pt-4 border-t border-black/[0.08] dark:border-white/[0.08] space-y-2.5">
            <div className="px-2 flex items-center gap-1.5 text-[11px] font-semibold text-[#767d8d] dark:text-[#767d8d]">
              <Layers className="w-3.5 h-3.5" aria-hidden="true" />
              <span>স্টোরি ইন্টেলিজেন্স</span>
            </div>
            <div className="space-y-1">
              {stories.slice(0, 3).map((story) => {
                const isSelected = activeStoryId === story.id;
                return (
                  <button
                    key={story.id}
                    type="button"
                    onClick={() => onOpenStory(story.id)}
                    className={`w-full text-left px-2.5 py-2 rounded-xl transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-white dark:bg-[#13161f] dekhi-hairline text-[#0e111b] dark:text-[#f3f2ee]'
                        : 'text-[#5a6070] dark:text-[#a8aebc] hover:text-[#0e111b] dark:hover:text-[#f3f2ee] hover:bg-black/[0.03] dark:hover:bg-white/[0.04]'
                    }`}
                  >
                    <p className="text-[12.5px] font-medium leading-snug line-clamp-2">
                      {story.title}
                    </p>
                    <p className="text-[10.5px] text-[#8b91a0] dark:text-[#767d8d] mt-1 tabular-nums">
                      {story.sourceCount} সূত্র · {story.category}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Preferences Area */}
      <div className="pt-4 border-t border-black/[0.08] dark:border-white/[0.08] space-y-3">
        {isCollapsed ? (
          <div className="flex justify-center">
            <ThemeSwitcher
              preference={themePreference}
              onChange={onChangeTheme}
              variant="compact"
            />
          </div>
        ) : (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between px-1">
              <span className="text-[11px] font-semibold text-[#767d8d]">
                রিডিং থিম
              </span>
              <span className="text-[11px] text-[#8b91a0] dark:text-[#767d8d]">
                ঢাকা সংস্করণ
              </span>
            </div>
            <ThemeSwitcher
              preference={themePreference}
              onChange={onChangeTheme}
              variant="segmented"
            />
            {showHapticsControl && (
              <button
                type="button"
                onClick={onToggleHaptics}
                aria-pressed={hapticsEnabled}
                className="w-full px-2.5 py-1.5 rounded-lg flex items-center justify-between text-[11.5px] text-[#5a6070] dark:text-[#a8aebc] hover:bg-black/[0.04] dark:hover:bg-white/[0.04] transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <Vibrate className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>হ্যাপটিক ফিডব্যাক</span>
                </span>
                <span className="font-semibold text-[#0e111b] dark:text-[#f3f2ee]">
                  {hapticsEnabled ? 'চালু' : 'বন্ধ'}
                </span>
              </button>
            )}
          </div>
        )}
      </div>
    </aside>
  );
}
