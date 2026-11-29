import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Layers, RefreshCw, Search } from 'lucide-react';
import { Article, Category } from '../types/news';
import { StoryIntelligence } from '../types/story';
import { CATEGORIES } from '../data/articles';
import { BreakingNewsBanner } from '../components/BreakingNewsBanner';
import { CategoryPill } from '../components/CategoryPill';
import { FeaturedArticle } from '../components/FeaturedArticle';
import { NewsCard } from '../components/NewsCard';
import { CompactNewsItem } from '../components/CompactNewsItem';
import { TrendingSection } from '../components/TrendingSection';
import { SkeletonLoader } from '../components/SkeletonLoader';

interface HomePageProps {
  articles: Article[];
  stories: StoryIntelligence[];
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onOpenArticle: (article: Article) => void;
  onOpenStory: (storyId: string) => void;
  onOpenSearch: () => void;
  onNavigateCategories: (category?: Category) => void;
  onRefreshComplete?: () => void;
}

function getEditorialGreeting(): string {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return 'শুভ সকাল';
  if (hour >= 12 && hour < 17) return 'শুভ অপরাহ্ন';
  if (hour >= 17 && hour < 21) return 'শুভ সন্ধ্যা';
  return 'শুভ রাত্রি';
}

const BENGALI_NUMBERS = ['০১', '০২', '০৩', '০৪', '০৫', '০৬', '০৭', '০৮'];

export function HomePage({
  articles,
  stories,
  savedIds,
  onToggleSave,
  onOpenArticle,
  onOpenStory,
  onOpenSearch,
  onNavigateCategories,
  onRefreshComplete,
}: HomePageProps) {
  const [selectedCategory, setSelectedCategory] = useState<'সব' | Category>('সব');
  const [isRefreshing, setIsRefreshing] = useState(false);

  const greeting = useMemo(() => getEditorialGreeting(), []);

  const breakingArticles = useMemo(
    () => articles.filter((a) => a.isBreaking),
    [articles]
  );

  const featuredArticle = useMemo(
    () => articles.find((a) => a.isFeatured) ?? articles[0],
    [articles]
  );

  const featuredStory = useMemo(
    () => stories.find((s) => s.primaryArticleId === featuredArticle.id),
    [stories, featuredArticle.id]
  );

  const trendingArticles = useMemo(
    () =>
      articles
        .filter((a) => a.isTrending)
        .sort((a, b) => (a.trendingRank ?? 99) - (b.trendingRank ?? 99))
        .slice(0, 5),
    [articles]
  );

  const popularArticles = useMemo(
    () => articles.filter((a) => a.isPopular).slice(0, 4),
    [articles]
  );

  const visualFeedArticles = useMemo(
    () =>
      articles.filter(
        (a) => a.id !== featuredArticle.id && Boolean(a.imageUrl)
      ),
    [articles, featuredArticle.id]
  );

  const editorialWireArticles = useMemo(
    () =>
      articles.filter(
        (a) => a.id !== featuredArticle.id && !a.imageUrl
      ),
    [articles, featuredArticle.id]
  );

  const categoryFiltered = useMemo(() => {
    if (selectedCategory === 'সব') return [];
    return articles.filter((a) => a.category === selectedCategory);
  }, [articles, selectedCategory]);

  const handleRefresh = () => {
    setIsRefreshing(true);
    window.setTimeout(() => {
      setIsRefreshing(false);
      onRefreshComplete?.();
    }, 340);
  };

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* Royal Editorial Masthead */}
      <section aria-label="সম্পাদকীয় পরিচিতি" className="pt-1 sm:pt-2 space-y-4">
        <div className="hidden md:flex items-center justify-between text-[11.5px] font-medium text-[#5a6070] dark:text-[#a8aebc] pb-2.5 border-b border-black/[0.1] dark:border-white/[0.1]">
          <span>রবিবার, ২৯ নভেম্বর ২০২৬ · ঢাকা সংস্করণ</span>
          <span className="tabular-nums">
            {stories.length}টি স্টোরি ইন্টেলিজেন্স ডসিয়ার · {articles.length}টি নির্বাচিত প্রতিবেদন
          </span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div className="space-y-2">
            <p className="md:hidden text-xs font-medium text-[#5a6070] dark:text-[#a8aebc]">
              রবিবার, ২৯ নভেম্বর ২০২৬ · ঢাকা সংস্করণ
            </p>
            <h1 className="font-editorial text-[30px] sm:text-[38px] lg:text-[46px] font-bold leading-[1.16] text-[#0e111b] dark:text-[#f3f2ee]">
              {greeting} — আজকের নির্বাচিত সংবাদ
            </h1>
            <p className="text-[14px] sm:text-[15px] text-[#5a6070] dark:text-[#a8aebc] max-w-2xl leading-relaxed">
              দেশের শীর্ষস্থানীয় সংবাদমাধ্যমগুলোর বাছাইকৃত প্রতিবেদন, স্টোরি ইন্টেলিজেন্স এবং বিশ্লেষণ এক মলাটে।
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              className="md:hidden inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-full bg-white dark:bg-[#13161f] dekhi-hairline text-xs font-medium text-[#0e111b] dark:text-[#f3f2ee]"
            >
              <Search className="w-3.5 h-3.5" aria-hidden="true" />
              <span>খুঁজুন</span>
            </button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={handleRefresh}
              className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-full bg-white dark:bg-[#13161f] dekhi-hairline text-xs font-medium text-[#5a6070] dark:text-[#a8aebc] hover:text-[#0e111b] dark:hover:text-[#f3f2ee] hover:bg-[#f3f1eb] dark:hover:bg-[#1b1f2b] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
              <span>সংস্করণ হালনাগাদ</span>
            </motion.button>
          </div>
        </div>

        {/* Classic Newspaper Double-Hairline Rule */}
        <div
          className="hidden sm:block border-t-2 border-black/[0.12] dark:border-white/[0.14] pt-[3px]"
          aria-hidden="true"
        >
          <div className="border-t border-black/[0.08] dark:border-white/[0.08]" />
        </div>
      </section>

      {/* Breaking News Dispatch */}
      <BreakingNewsBanner
        articles={breakingArticles}
        onSelectArticle={onOpenArticle}
      />

      {/* Category Shortcuts Bar */}
      <section aria-label="বিভাগ অনুযায়ী ফিল্টার" className="space-y-2">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          <CategoryPill
            label="সব খবর"
            isActive={selectedCategory === 'সব'}
            onClick={() => setSelectedCategory('সব')}
          />
          {CATEGORIES.map((cat) => (
            <CategoryPill
              key={cat.name}
              label={cat.name}
              isActive={selectedCategory === cat.name}
              onClick={() => setSelectedCategory(cat.name)}
            />
          ))}
        </div>
      </section>

      {isRefreshing ? (
        <SkeletonLoader />
      ) : selectedCategory !== 'সব' ? (
        /* Filtered Category Feed */
        <section aria-label={`${selectedCategory} সংবাদ`} className="space-y-6">
          <div className="flex items-center justify-between gap-4 pb-3 border-b border-black/[0.08] dark:border-white/[0.08]">
            <div>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#0e111b] dark:text-[#f3f2ee]">
                {selectedCategory}
              </h2>
              <p className="text-xs sm:text-sm text-[#5a6070] dark:text-[#a8aebc] mt-1">
                মোট{' '}
                <span className="tabular-nums font-semibold text-[#0e111b] dark:text-[#f0c43e]">
                  {categoryFiltered.length}
                </span>
                টি প্রতিবেদন
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSelectedCategory('সব')}
              className="min-h-[40px] px-4 py-2 rounded-full bg-white dark:bg-[#13161f] dekhi-hairline text-xs font-medium text-[#0e111b] dark:text-[#f3f2ee] hover:bg-[#f3f1eb] dark:hover:bg-[#1b1f2b] transition-colors cursor-pointer"
            >
              সব খবরে ফিরুন
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categoryFiltered.map((article, idx) => (
              <NewsCard
                key={article.id}
                article={article}
                index={idx}
                isSaved={savedIds.includes(article.id)}
                onToggleSave={onToggleSave}
                onOpenArticle={onOpenArticle}
              />
            ))}
          </div>
        </section>
      ) : (
        /* 3-Tier Broadsheet Editorial Home Feed */
        <div className="space-y-12">
          {/* Tier 1: Lead Featured Story */}
          <section aria-label="প্রধান প্রতিবেদন">
            <FeaturedArticle
              article={featuredArticle}
              isSaved={savedIds.includes(featuredArticle.id)}
              onToggleSave={onToggleSave}
              onOpenArticle={onOpenArticle}
              storyId={featuredStory?.id}
              storySourceCount={featuredStory?.sourceCount}
              onOpenStory={onOpenStory}
            />
          </section>

          {/* Flagship Story Intelligence Dossiers */}
          <section aria-label="স্টোরি ইন্টেলিজেন্স" className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3 border-b border-black/[0.08] dark:border-white/[0.08]">
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-full bg-[#ffdd00] dark:bg-[#f0c43e] flex items-center justify-center shrink-0">
                  <Layers className="w-4 h-4 text-[#0b0d12]" strokeWidth={2.1} />
                </span>
                <div>
                  <h2 className="font-editorial text-[22px] sm:text-2xl font-bold text-[#0e111b] dark:text-[#f3f2ee]">
                    স্টোরি ইন্টেলিজেন্স — সমন্বিত অনুসন্ধান
                  </h2>
                </div>
              </div>
              <span className="text-xs text-[#767d8d]">
                একাধিক সূত্রের টাইমলাইন, দৃষ্টিভঙ্গি ও ভিন্নমত বিশ্লেষণ
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {stories.map((story) => (
                <motion.button
                  key={story.id}
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.985 }}
                  onClick={() => onOpenStory(story.id)}
                  className="group text-left rounded-3xl bg-white dark:bg-[#13161f] dekhi-card-shadow p-5 flex flex-col justify-between gap-4 hover:shadow-[0_12px_30px_-16px_rgba(0,0,0,0.16)] dark:hover:shadow-[0_12px_30px_-16px_rgba(0,0,0,0.55)] transition-shadow cursor-pointer"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-[11px] text-[#5a6070] dark:text-[#a8aebc]">
                      <span className="font-semibold text-[#0e111b] dark:text-[#f0c43e]">
                        {story.category}
                      </span>
                      <span className="tabular-nums text-[#767d8d]">
                        {story.sourceCount} সূত্র · {story.articleCount} নিবন্ধ
                      </span>
                    </div>
                    <h3 className="font-editorial text-[16px] font-bold leading-[1.38] text-[#0e111b] dark:text-[#f3f2ee] group-hover:underline underline-offset-4">
                      {story.title}
                    </h3>
                    <p className="text-[12.5px] text-[#5a6070] dark:text-[#a8aebc] line-clamp-2 leading-relaxed">
                      {story.contextualDescription}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-black/[0.06] dark:border-white/[0.07] flex items-center justify-between text-xs font-medium text-[#0e111b] dark:text-[#f3f2ee]">
                    <span>{story.latestUpdate.split('·')[0].trim()}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#767d8d] group-hover:text-[#0e111b] dark:group-hover:text-[#f0c43e] transition-colors" />
                  </div>
                </motion.button>
              ))}
            </div>
          </section>

          {/* Tier 2: Asymmetric Visual Grid + Trending Sidebar */}
          <section
            aria-label="প্রচ্ছদ ও ট্রেন্ডিং সংবাদ"
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            <div className="lg:col-span-8 space-y-5">
              <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-black/[0.08] dark:border-white/[0.08]">
                <h2 className="font-editorial text-[22px] sm:text-2xl font-bold text-[#0e111b] dark:text-[#f3f2ee]">
                  সচিত্র প্রতিবেদন
                </h2>
                <span className="text-xs text-[#767d8d]">
                  মাঠের খবর ও অর্থনীতি
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {visualFeedArticles.slice(0, 4).map((article, idx) => (
                  <NewsCard
                    key={article.id}
                    article={article}
                    index={idx}
                    isSaved={savedIds.includes(article.id)}
                    onToggleSave={onToggleSave}
                    onOpenArticle={onOpenArticle}
                  />
                ))}
              </div>
            </div>

            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-8">
              <TrendingSection
                articles={trendingArticles}
                onOpenArticle={onOpenArticle}
              />

              {/* Popular Stories Editorial Box */}
              <div className="rounded-3xl bg-[#11131a] dark:bg-[#171b26] dark:border dark:border-white/[0.08] text-white p-6 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#ffdd00] dark:text-[#f0c43e]">
                    জনপ্রিয় পাঠ
                  </span>
                  <span className="text-xs text-white/55">সম্পাদকের পছন্দ</span>
                </div>
                <div className="divide-y divide-white/12">
                  {popularArticles.slice(0, 3).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onOpenArticle(item)}
                      className="group w-full py-3 first:pt-1 last:pb-1 text-left block cursor-pointer"
                    >
                      <p className="text-[11px] text-white/60 mb-1">
                        {item.category} · {item.source}
                      </p>
                      <h3 className="font-editorial text-[15px] font-semibold leading-snug text-white group-hover:text-[#ffdd00] dark:group-hover:text-[#f0c43e] transition-colors">
                        {item.title}
                      </h3>
                    </button>
                  ))}
                </div>
              </div>
            </aside>
          </section>

          {/* Tier 3: Latest Analysis & Compact Wire Dispatches */}
          <section
            aria-label="সর্বশেষ সংবাদ ও মতামত"
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            {/* Left: Typographic Feature Cards */}
            <div className="lg:col-span-5 space-y-5">
              <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-black/[0.08] dark:border-white/[0.08]">
                <h2 className="font-editorial text-[22px] sm:text-2xl font-bold text-[#0e111b] dark:text-[#f3f2ee]">
                  মতামত ও গভীর বিশ্লেষণ
                </h2>
                <button
                  type="button"
                  onClick={() => onNavigateCategories('মতামত')}
                  className="text-xs font-medium text-[#5a6070] dark:text-[#a8aebc] hover:text-[#0e111b] dark:hover:text-[#f0c43e] underline-offset-4 hover:underline cursor-pointer"
                >
                  সব মতামত
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-5">
                {visualFeedArticles.slice(4).map((article, idx) => (
                  <NewsCard
                    key={article.id}
                    article={article}
                    index={idx}
                    isSaved={savedIds.includes(article.id)}
                    onToggleSave={onToggleSave}
                    onOpenArticle={onOpenArticle}
                  />
                ))}
                {editorialWireArticles.slice(0, 2).map((article, idx) => (
                  <NewsCard
                    key={article.id}
                    article={article}
                    index={idx + 1}
                    isSaved={savedIds.includes(article.id)}
                    onToggleSave={onToggleSave}
                    onOpenArticle={onOpenArticle}
                  />
                ))}
              </div>
            </div>

            {/* Right: Newspaper Wire List */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-black/[0.08] dark:border-white/[0.08]">
                <h2 className="font-editorial text-[22px] sm:text-2xl font-bold text-[#0e111b] dark:text-[#f3f2ee]">
                  দিনের অন্যান্য সংবাদ
                </h2>
                <span className="text-xs text-[#767d8d]">
                  সংক্ষিপ্ত বার্তা ও প্রতিবেদন
                </span>
              </div>

              <div className="rounded-3xl bg-white dark:bg-[#13161f] dekhi-card-shadow px-5 sm:px-7 py-2">
                {editorialWireArticles.slice(2).map((article, idx) => (
                  <CompactNewsItem
                    key={article.id}
                    article={article}
                    indexNumber={BENGALI_NUMBERS[idx] ?? `0${idx + 1}`}
                    isSaved={savedIds.includes(article.id)}
                    onToggleSave={onToggleSave}
                    onOpenArticle={onOpenArticle}
                  />
                ))}
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
