/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { ARTICLES } from './data/articles';
import { STORIES } from './data/stories';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useTheme } from './hooks/useTheme';
import { useScrollDirection } from './hooks/useScrollDirection';
import { triggerHaptic } from './utils/haptics';
import {
  Article,
  Category,
  NavTab,
  ReadingFontSize,
  ThemePreference,
} from './types/news';
import { StoryIntelligence } from './types/story';
import { BrandSplash } from './components/BrandSplash';
import { DesktopSidebar } from './components/DesktopSidebar';
import { TabletNavRail } from './components/TabletNavRail';
import { MobileHeader } from './components/MobileHeader';
import { FloatingNavigation } from './components/FloatingNavigation';
import { SearchOverlay } from './components/SearchOverlay';
import { HomePage } from './pages/HomePage';
import { DiscoverPage } from './pages/DiscoverPage';
import { CategoriesPage } from './pages/CategoriesPage';
import { SavedPage } from './pages/SavedPage';
import { ArticlePage } from './pages/ArticlePage';
import { StoryIntelligencePage } from './pages/StoryIntelligencePage';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [selectedCategory, setSelectedCategory] = useState<Category>('বাংলাদেশ');
  const [activeArticle, setActiveArticle] = useState<Article | null>(null);
  const [activeStory, setActiveStory] = useState<StoryIntelligence | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchInitialQuery, setSearchInitialQuery] = useState('');

  const { preference: themePreference, setPreference: setTheme } = useTheme();
  const { direction: scrollDirection, isAtTop } = useScrollDirection();

  const [isSidebarCollapsed, setIsSidebarCollapsed] = useLocalStorage<boolean>(
    'dekhi_sidebar_collapsed',
    false
  );
  const [hapticsEnabled, setHapticsEnabled] = useLocalStorage<boolean>(
    'dekhi_haptics_enabled',
    true
  );
  const [savedIds, setSavedIds] = useLocalStorage<string[]>(
    'dekhi_saved_articles',
    ['art-1', 'art-4']
  );
  const [recentSearches, setRecentSearches] = useLocalStorage<string[]>(
    'dekhi_recent_searches',
    ['মেট্রোরেল', 'সুন্দরবন']
  );
  const [fontSize, setFontSize] = useLocalStorage<ReadingFontSize>(
    'dekhi_reading_font_size',
    'md'
  );

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setShowSplash(false);
    }, 520);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleGlobalKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchInitialQuery('');
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, []);

  const savedArticles = useMemo(
    () => ARTICLES.filter((article) => savedIds.includes(article.id)),
    [savedIds]
  );

  const matchingStoryForArticle = useMemo(() => {
    if (!activeArticle) return undefined;
    return STORIES.find(
      (s) =>
        s.primaryArticleId === activeArticle.id ||
        s.sources.some((src) => src.linkedArticleId === activeArticle.id)
    );
  }, [activeArticle]);

  const handleToggleSave = (id: string) => {
    triggerHaptic('medium', hapticsEnabled);
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [id, ...prev]
    );
  };

  const handleNavigate = (tab: NavTab) => {
    triggerHaptic('light', hapticsEnabled);
    setActiveArticle(null);
    setActiveStory(null);
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenArticle = (article: Article) => {
    triggerHaptic('light', hapticsEnabled);
    setActiveStory(null);
    setActiveArticle(article);
  };

  const handleOpenArticleById = (articleId: string) => {
    const found = ARTICLES.find((a) => a.id === articleId);
    if (found) {
      triggerHaptic('light', hapticsEnabled);
      setActiveStory(null);
      setActiveArticle(found);
    }
  };

  const handleOpenStory = (storyId: string) => {
    const found = STORIES.find((s) => s.id === storyId);
    if (found) {
      triggerHaptic('light', hapticsEnabled);
      setActiveArticle(null);
      setActiveStory(found);
    }
  };

  const handleOpenCategory = (category?: Category) => {
    triggerHaptic('light', hapticsEnabled);
    if (category) {
      setSelectedCategory(category);
    }
    setActiveArticle(null);
    setActiveStory(null);
    setActiveTab('categories');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenSearch = (initial = '') => {
    triggerHaptic('light', hapticsEnabled);
    setSearchInitialQuery(initial);
    setIsSearchOpen(true);
  };

  const handleChangeTheme = (theme: ThemePreference) => {
    triggerHaptic('light', hapticsEnabled);
    setTheme(theme);
  };

  const handleChangeFontSize = (size: ReadingFontSize) => {
    triggerHaptic('light', hapticsEnabled);
    setFontSize(size);
  };

  const handleAddRecentSearch = (query: string) => {
    const clean = query.trim();
    if (!clean) return;
    setRecentSearches((prev) =>
      [clean, ...prev.filter((item) => item !== clean)].slice(0, 8)
    );
  };

  const handleRemoveRecentSearch = (query: string) => {
    setRecentSearches((prev) => prev.filter((item) => item !== query));
  };

  const isReadingView = Boolean(activeArticle) || Boolean(activeStory);
  const hideFloatingNav =
    isReadingView && scrollDirection === 'down' && !isAtTop;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col md:flex-row bg-[#faf9f5] dark:bg-[#0b0d12] text-[#0e111b] dark:text-[#f3f2ee] transition-colors duration-200">
        <BrandSplash isVisible={showSplash} />

        {/* Desktop Editorial Workspace Sidebar (lg+) */}
        <DesktopSidebar
          activeTab={activeTab}
          activeStoryId={activeStory?.id}
          isCollapsed={isSidebarCollapsed}
          onToggleCollapse={() => {
            triggerHaptic('light', hapticsEnabled);
            setIsSidebarCollapsed((prev) => !prev);
          }}
          onNavigate={handleNavigate}
          onOpenSearch={() => handleOpenSearch('')}
          onOpenStory={handleOpenStory}
          stories={STORIES}
          savedCount={savedIds.length}
          themePreference={themePreference}
          onChangeTheme={handleChangeTheme}
          hapticsEnabled={hapticsEnabled}
          onToggleHaptics={() => {
            const next = !hapticsEnabled;
            setHapticsEnabled(next);
            if (next) triggerHaptic('medium', true);
          }}
        />

        {/* Tablet Hybrid Navigation Rail (md to < lg) */}
        <TabletNavRail
          activeTab={activeTab}
          onNavigate={handleNavigate}
          onOpenSearch={() => handleOpenSearch('')}
          savedCount={savedIds.length}
          themePreference={themePreference}
          onChangeTheme={handleChangeTheme}
        />

        {/* Main Editorial Canvas Column */}
        <div className="flex-1 min-w-0 flex flex-col">
          {/* Phone Compact Sticky Header (< md) */}
          <MobileHeader
            onNavigateHome={() => handleNavigate('home')}
            onOpenSearch={() => handleOpenSearch('')}
            themePreference={themePreference}
            onChangeTheme={handleChangeTheme}
          />

          <main className="flex-1 w-full max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-10 pt-5 sm:pt-8 pb-28 md:pb-14">
            <AnimatePresence mode="wait">
              {activeStory ? (
                <StoryIntelligencePage
                  key={`story-${activeStory.id}`}
                  story={activeStory}
                  onBack={() => {
                    triggerHaptic('light', hapticsEnabled);
                    setActiveStory(null);
                  }}
                  onOpenArticleById={handleOpenArticleById}
                  onOpenStoryById={handleOpenStory}
                  onRefreshComplete={() =>
                    triggerHaptic('success', hapticsEnabled)
                  }
                />
              ) : activeArticle ? (
                <ArticlePage
                  key={`article-${activeArticle.id}`}
                  article={activeArticle}
                  allArticles={ARTICLES}
                  matchingStory={matchingStoryForArticle}
                  isSaved={savedIds.includes(activeArticle.id)}
                  savedIds={savedIds}
                  onToggleSave={handleToggleSave}
                  onBack={() => {
                    triggerHaptic('light', hapticsEnabled);
                    setActiveArticle(null);
                  }}
                  onOpenArticle={handleOpenArticle}
                  onOpenStory={handleOpenStory}
                  onSelectCategory={(cat) => handleOpenCategory(cat)}
                  fontSize={fontSize}
                  onChangeFontSize={handleChangeFontSize}
                  onShareFeedback={() =>
                    triggerHaptic('success', hapticsEnabled)
                  }
                />
              ) : (
                <motion.div
                  key={`tab-${activeTab}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                >
                  {activeTab === 'home' && (
                    <HomePage
                      articles={ARTICLES}
                      stories={STORIES}
                      savedIds={savedIds}
                      onToggleSave={handleToggleSave}
                      onOpenArticle={handleOpenArticle}
                      onOpenStory={handleOpenStory}
                      onOpenSearch={() => handleOpenSearch('')}
                      onNavigateCategories={handleOpenCategory}
                      onRefreshComplete={() =>
                        triggerHaptic('success', hapticsEnabled)
                      }
                    />
                  )}

                  {activeTab === 'discover' && (
                    <DiscoverPage
                      articles={ARTICLES}
                      stories={STORIES}
                      savedIds={savedIds}
                      onToggleSave={handleToggleSave}
                      onOpenArticle={handleOpenArticle}
                      onOpenStory={handleOpenStory}
                      onSearchTopic={(topic) => handleOpenSearch(topic)}
                    />
                  )}

                  {activeTab === 'categories' && (
                    <CategoriesPage
                      articles={ARTICLES}
                      selectedCategory={selectedCategory}
                      onSelectCategory={(cat) => {
                        triggerHaptic('light', hapticsEnabled);
                        setSelectedCategory(cat);
                      }}
                      savedIds={savedIds}
                      onToggleSave={handleToggleSave}
                      onOpenArticle={handleOpenArticle}
                    />
                  )}

                  {activeTab === 'saved' && (
                    <SavedPage
                      savedArticles={savedArticles}
                      onRemoveBookmark={handleToggleSave}
                      onClearAll={() => {
                        triggerHaptic('medium', hapticsEnabled);
                        setSavedIds([]);
                      }}
                      onOpenArticle={handleOpenArticle}
                      onBrowseHome={() => handleNavigate('home')}
                    />
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </main>

          {/* Quiet Editorial Footer */}
          <footer className="border-t border-black/[0.08] dark:border-white/[0.08] bg-white/60 dark:bg-[#0f121a]/70 pb-28 md:pb-10">
            <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-10 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#5a6070] dark:text-[#a8aebc]">
              <div className="space-y-1">
                <p className="font-semibold text-[#0e111b] dark:text-[#f3f2ee] text-sm">
                  dekhi
                </p>
                <p>
                  বাংলাদেশের প্রিমিয়াম সংবাদ সংকলন ও স্টোরি ইন্টেলিজেন্স · নমুনা সম্পাদকীয় সংস্করণ
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => handleNavigate('home')}
                  className="hover:text-[#0e111b] dark:hover:text-[#f0c43e] transition-colors cursor-pointer"
                >
                  Home
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigate('discover')}
                  className="hover:text-[#0e111b] dark:hover:text-[#f0c43e] transition-colors cursor-pointer"
                >
                  Discover
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigate('categories')}
                  className="hover:text-[#0e111b] dark:hover:text-[#f0c43e] transition-colors cursor-pointer"
                >
                  Categories
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigate('saved')}
                  className="hover:text-[#0e111b] dark:hover:text-[#f0c43e] transition-colors cursor-pointer"
                >
                  Saved
                </button>
              </div>
            </div>
          </footer>
        </div>

        {/* Phone Floating iOS-Style Navigation (< md) */}
        <FloatingNavigation
          activeTab={activeTab}
          onSelectTab={handleNavigate}
          savedCount={savedIds.length}
          isHidden={hideFloatingNav}
        />

        <SearchOverlay
          isOpen={isSearchOpen}
          onClose={() => setIsSearchOpen(false)}
          articles={ARTICLES}
          recentSearches={recentSearches}
          onAddRecentSearch={handleAddRecentSearch}
          onRemoveRecentSearch={handleRemoveRecentSearch}
          onClearRecentSearches={() => setRecentSearches([])}
          onOpenArticle={handleOpenArticle}
          initialQuery={searchInitialQuery}
        />
      </div>
    </MotionConfig>
  );
}

