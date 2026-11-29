import { useMemo } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Article, Category } from '../types/news';
import { CATEGORIES } from '../data/articles';
import { CategoryPill } from '../components/CategoryPill';
import { NewsCard } from '../components/NewsCard';

interface CategoriesPageProps {
  articles: Article[];
  selectedCategory: Category;
  onSelectCategory: (category: Category) => void;
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onOpenArticle: (article: Article) => void;
}

export function CategoriesPage({
  articles,
  selectedCategory,
  onSelectCategory,
  savedIds,
  onToggleSave,
  onOpenArticle,
}: CategoriesPageProps) {
  const categoryCounts = useMemo(() => {
    const map = new Map<Category, number>();
    CATEGORIES.forEach((cat) => {
      map.set(
        cat.name,
        articles.filter((a) => a.category === cat.name).length
      );
    });
    return map;
  }, [articles]);

  const activeArticles = useMemo(
    () => articles.filter((a) => a.category === selectedCategory),
    [articles, selectedCategory]
  );

  const activeMeta = useMemo(
    () => CATEGORIES.find((c) => c.name === selectedCategory) ?? CATEGORIES[0],
    [selectedCategory]
  );

  return (
    <div className="space-y-10">
      {/* Header */}
      <header className="space-y-2.5 pt-2 max-w-2xl">
        <p className="text-xs font-semibold text-[#5a6070] dark:text-[#a8aebc]">
          বিভাগীয় সূচিপত্র · ১০টি বিভাগ
        </p>
        <h1 className="font-editorial text-[30px] sm:text-[38px] font-bold leading-[1.2] text-[#0e111b] dark:text-[#f3f2ee]">
          বিষয়ভিত্তিক সংবাদ ও বিশ্লেষণ
        </h1>
        <p className="text-[15px] text-[#5a6070] dark:text-[#a8aebc]">
          যেকোনো একটি বিভাগ নির্বাচন করে সেই বিষয়ের সাম্প্রতিক প্রতিবেদনগুলো পড়ুন।
        </p>
      </header>

      {/* Quick Category Switcher */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {CATEGORIES.map((cat) => (
          <CategoryPill
            key={cat.name}
            label={cat.name}
            count={categoryCounts.get(cat.name) ?? 0}
            isActive={selectedCategory === cat.name}
            onClick={() => onSelectCategory(cat.name)}
          />
        ))}
      </div>

      {/* Category Directory Cards */}
      <section
        aria-label="সব বিভাগ"
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5"
      >
        {CATEGORIES.map((cat) => {
          const isActive = selectedCategory === cat.name;
          const count = categoryCounts.get(cat.name) ?? 0;

          return (
            <motion.button
              key={cat.name}
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={() => onSelectCategory(cat.name)}
              aria-pressed={isActive}
              className={`text-left rounded-2xl p-4 transition-all duration-150 cursor-pointer flex flex-col justify-between gap-3 min-h-[116px] ${
                isActive
                  ? 'bg-[#0e111b] dark:bg-[#f0c43e] text-white dark:text-[#0b0d12] shadow-md'
                  : 'bg-white dark:bg-[#13161f] dekhi-card-shadow text-[#0e111b] dark:text-[#f3f2ee] hover:bg-[#f6f5f0] dark:hover:bg-[#1b1f2b]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`text-[11px] font-medium ${
                    isActive
                      ? 'text-[#ffdd00] dark:text-[#0b0d12]/80'
                      : 'text-[#767d8d]'
                  }`}
                >
                  {cat.englishName}
                </span>
                <span
                  className={`text-xs tabular-nums font-semibold ${
                    isActive
                      ? 'text-white/80 dark:text-[#0b0d12]/85'
                      : 'text-[#5a6070] dark:text-[#a8aebc]'
                  }`}
                >
                  {count}
                </span>
              </div>

              <div>
                <h2 className="font-editorial text-lg font-bold leading-snug">
                  {cat.name}
                </h2>
                <p
                  className={`text-xs mt-1 line-clamp-2 leading-relaxed ${
                    isActive
                      ? 'text-white/75 dark:text-[#0b0d12]/80'
                      : 'text-[#5a6070] dark:text-[#a8aebc]'
                  }`}
                >
                  {cat.description}
                </p>
              </div>
            </motion.button>
          );
        })}
      </section>

      {/* Active Category Stories */}
      <section aria-label={`${selectedCategory} প্রতিবেদন`} className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-black/[0.08] dark:border-white/[0.08]">
          <div>
            <p className="text-xs text-[#767d8d]">
              {activeMeta.accentLabel} · {activeMeta.englishName}
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#0e111b] dark:text-[#f3f2ee] mt-1">
              {selectedCategory} বিভাগের সংবাদ
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5a6070] dark:text-[#a8aebc]">
            <span className="tabular-nums font-semibold text-[#0e111b] dark:text-[#f0c43e]">
              {activeArticles.length}
            </span>
            <span>টি প্রতিবেদন</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activeArticles.map((article, idx) => (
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
    </div>
  );
}
