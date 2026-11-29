import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Bookmark, Trash2 } from 'lucide-react';
import { Article, Category } from '../types/news';
import { CategoryPill } from './CategoryPill';
import { EditorialImage } from './EditorialImage';

interface SavedArticleListProps {
  savedArticles: Article[];
  onRemoveBookmark: (id: string) => void;
  onClearAll: () => void;
  onOpenArticle: (article: Article) => void;
  onBrowseHome: () => void;
}

export function SavedArticleList({
  savedArticles,
  onRemoveBookmark,
  onClearAll,
  onOpenArticle,
  onBrowseHome,
}: SavedArticleListProps) {
  const [selectedCategory, setSelectedCategory] = useState<'সব' | Category>('সব');

  const availableCategories = useMemo(() => {
    const unique = Array.from(new Set(savedArticles.map((a) => a.category)));
    return unique;
  }, [savedArticles]);

  const filtered = useMemo(() => {
    if (selectedCategory === 'সব') return savedArticles;
    return savedArticles.filter((a) => a.category === selectedCategory);
  }, [savedArticles, selectedCategory]);

  if (savedArticles.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="rounded-[32px] bg-white dark:bg-[#13161f] dekhi-card-shadow px-6 py-16 sm:py-20 text-center space-y-5 max-w-2xl mx-auto"
      >
        <div className="w-14 h-14 rounded-full bg-[#f3f1eb] dark:bg-[#1b1f2b] mx-auto flex items-center justify-center">
          <Bookmark
            className="w-6 h-6 text-[#5a6070] dark:text-[#a8aebc]"
            strokeWidth={1.75}
          />
        </div>
        <div className="space-y-2">
          <h2 className="font-editorial text-2xl font-bold text-[#0e111b] dark:text-[#f3f2ee]">
            এখনো কোনো সংবাদ সংরক্ষণ করা হয়নি
          </h2>
          <p className="text-sm sm:text-[15px] text-[#5a6070] dark:text-[#a8aebc] max-w-md mx-auto leading-relaxed">
            আপনার পছন্দের প্রতিবেদন বা বিশ্লেষণগুলো পরে পড়ার জন্য বুকমার্ক আইকনে ট্যাপ করে এখানে সংরক্ষণ করতে পারেন।
          </p>
        </div>
        <motion.button
          type="button"
          whileTap={{ scale: 0.96 }}
          onClick={onBrowseHome}
          className="inline-flex items-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full bg-[#0e111b] dark:bg-[#f0c43e] text-white dark:text-[#0b0d12] text-sm font-medium hover:opacity-90 transition-opacity cursor-pointer"
        >
          <span>সংবাদ ফিডে ফিরুন</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </motion.button>
      </motion.div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Filter & Clear Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          <CategoryPill
            label="সব সংরক্ষিত"
            count={savedArticles.length}
            isActive={selectedCategory === 'সব'}
            onClick={() => setSelectedCategory('সব')}
          />
          {availableCategories.map((cat) => (
            <CategoryPill
              key={cat}
              label={cat}
              count={savedArticles.filter((a) => a.category === cat).length}
              isActive={selectedCategory === cat}
              onClick={() => setSelectedCategory(cat)}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={onClearAll}
          className="inline-flex items-center gap-1.5 self-start sm:self-auto min-h-[40px] px-4 py-2 rounded-full bg-white dark:bg-[#13161f] dekhi-hairline text-xs font-medium text-[#5a6070] dark:text-[#a8aebc] hover:text-[#0e111b] dark:hover:text-[#f3f2ee] hover:bg-[#f3f1eb] dark:hover:bg-[#1b1f2b] transition-colors shrink-0 cursor-pointer"
        >
          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
          <span>তালিকা খালি করুন</span>
        </button>
      </div>

      {/* Saved List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <AnimatePresence mode="popLayout">
          {filtered.map((article) => (
            <motion.article
              layout
              key={article.id}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="group rounded-3xl bg-white dark:bg-[#13161f] dekhi-card-shadow overflow-hidden flex flex-col justify-between"
            >
              <div className="flex flex-col sm:flex-row gap-4 p-5">
                {article.imageUrl && (
                  <button
                    type="button"
                    onClick={() => onOpenArticle(article)}
                    className="sm:w-32 sm:h-32 rounded-2xl overflow-hidden shrink-0 cursor-pointer"
                    aria-label={`পড়ুন: ${article.title}`}
                  >
                    <EditorialImage
                      src={article.imageUrl}
                      alt={article.title}
                      category={article.category}
                      aspectClassName="aspect-[16/10] sm:aspect-square sm:h-full"
                    />
                  </button>
                )}

                <div className="min-w-0 flex-1 space-y-2">
                  <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#5a6070] dark:text-[#a8aebc]">
                    <span className="font-medium text-[#0e111b] dark:text-[#f0c43e]">
                      {article.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{article.source}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenArticle(article)}
                    className="text-left block w-full cursor-pointer"
                  >
                    <h3 className="font-editorial text-[17px] font-bold leading-[1.38] text-[#0e111b] dark:text-[#f3f2ee] group-hover:underline underline-offset-4">
                      {article.title}
                    </h3>
                  </button>

                  <p className="text-[13px] text-[#5a6070] dark:text-[#a8aebc] line-clamp-2 leading-relaxed">
                    {article.summary}
                  </p>
                </div>
              </div>

              <div className="px-5 py-3 border-t border-black/[0.06] dark:border-white/[0.07] flex items-center justify-between gap-3 bg-[#faf9f5]/70 dark:bg-[#0f121a]/80">
                <span className="text-xs text-[#767d8d]">
                  {article.publishedDate} · {article.author}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onRemoveBookmark(article.id)}
                    className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-full text-xs font-medium text-[#5a6070] dark:text-[#a8aebc] hover:text-[#0e111b] dark:hover:text-[#f3f2ee] hover:bg-[#eae8e1] dark:hover:bg-[#1b1f2b] transition-colors cursor-pointer"
                  >
                    <Bookmark className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                    <span>সরান</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenArticle(article)}
                    className="min-h-[38px] px-4 py-1.5 rounded-full bg-[#0e111b] dark:bg-[#f0c43e] text-white dark:text-[#0b0d12] text-xs font-medium hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    পড়ুন
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
