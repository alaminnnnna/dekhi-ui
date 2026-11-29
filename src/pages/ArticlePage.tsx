import { useEffect, useMemo } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Layers } from 'lucide-react';
import { Article, Category, ReadingFontSize } from '../types/news';
import { StoryIntelligence } from '../types/story';
import { ReadingProgress } from '../components/ReadingProgress';
import { ArticleHeader } from '../components/ArticleHeader';
import { ArticleActions } from '../components/ArticleActions';
import { ArticleContent } from '../components/ArticleContent';
import { NewsCard } from '../components/NewsCard';

interface ArticlePageProps {
  article: Article;
  allArticles: Article[];
  matchingStory?: StoryIntelligence;
  isSaved: boolean;
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onBack: () => void;
  onOpenArticle: (article: Article) => void;
  onOpenStory?: (storyId: string) => void;
  onSelectCategory: (category: Category) => void;
  fontSize: ReadingFontSize;
  onChangeFontSize: (size: ReadingFontSize) => void;
  onShareFeedback?: () => void;
}

export function ArticlePage({
  article,
  allArticles,
  matchingStory,
  isSaved,
  savedIds,
  onToggleSave,
  onBack,
  onOpenArticle,
  onOpenStory,
  onSelectCategory,
  fontSize,
  onChangeFontSize,
  onShareFeedback,
}: ArticlePageProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [article.id]);

  const relatedArticles = useMemo(() => {
    const sameCategory = allArticles.filter(
      (a) => a.id !== article.id && a.category === article.category
    );
    const others = allArticles.filter(
      (a) => a.id !== article.id && a.category !== article.category
    );
    return [...sameCategory, ...others].slice(0, 3);
  }, [allArticles, article.id, article.category]);

  return (
    <motion.article
      key={article.id}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-8 sm:space-y-10 pt-2"
    >
      <ReadingProgress />

      <ArticleHeader
        article={article}
        onBack={onBack}
        onSelectCategory={onSelectCategory}
      />

      {/* Phone & Tablet Inline Reading Controls */}
      <div className="lg:hidden">
        <ArticleActions
          article={article}
          isSaved={isSaved}
          onToggleSave={onToggleSave}
          fontSize={fontSize}
          onChangeFontSize={onChangeFontSize}
          onShareFeedback={onShareFeedback}
          variant="inline"
        />
      </div>

      {/* Desktop Asymmetric Editorial Workspace / Phone & Tablet Single Flow */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-8 space-y-8">
          <ArticleContent article={article} fontSize={fontSize} />

          {/* Mobile & Tablet Story Intelligence Callout */}
          {matchingStory && onOpenStory && (
            <aside className="lg:hidden max-w-[68ch] mx-auto rounded-3xl bg-[#11131a] dark:bg-[#171b26] dark:border dark:border-white/[0.08] text-white p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#ffdd00] dark:text-[#f0c43e]">
                  <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>স্টোরি ইন্টেলিজেন্স · {matchingStory.sourceCount}টি সূত্র</span>
                </div>
                <h2 className="font-editorial text-lg sm:text-xl font-bold leading-snug text-white">
                  {matchingStory.title}
                </h2>
                <p className="text-xs text-white/70">
                  অন্যান্য পত্রিকার কাভারেজ, কালানুক্রমিক টাইমলাইন ও ভিন্নমত তুলনা করুন।
                </p>
              </div>
              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => onOpenStory(matchingStory.id)}
                className="inline-flex items-center justify-center gap-2 min-h-[42px] px-5 py-2 rounded-full bg-[#ffdd00] dark:bg-[#f0c43e] text-[#0b0d12] text-xs font-bold hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>স্টোরি বিশ্লেষণ দেখুন</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </motion.button>
            </aside>
          )}
        </div>

        {/* Desktop Context-Aware Sticky Reading Panel */}
        <aside
          aria-label="পাঠক সরঞ্জাম ও প্রসঙ্গ"
          className="hidden lg:block lg:col-span-4 sticky top-8 space-y-5"
        >
          <div className="rounded-3xl bg-white dark:bg-[#13161f] dekhi-card-shadow p-6 space-y-5">
            <ArticleActions
              article={article}
              isSaved={isSaved}
              onToggleSave={onToggleSave}
              fontSize={fontSize}
              onChangeFontSize={onChangeFontSize}
              onShareFeedback={onShareFeedback}
              variant="panel"
            />

            <div className="pt-4 border-t border-black/[0.08] dark:border-white/[0.08] space-y-2">
              <p className="text-[11px] font-semibold text-[#767d8d]">
                মূল সারসংক্ষেপ
              </p>
              <p className="text-[13px] leading-[1.68] text-[#5a6070] dark:text-[#a8aebc]">
                {article.summary}
              </p>
            </div>
          </div>

          {matchingStory && onOpenStory && (
            <div className="rounded-3xl bg-[#11131a] dark:bg-[#171b26] dark:border dark:border-white/[0.08] text-white p-6 space-y-4">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#ffdd00] dark:text-[#f0c43e]">
                <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                <span>স্টোরি ইন্টেলিজেন্স · {matchingStory.sourceCount}টি সূত্র</span>
              </div>
              <h2 className="font-editorial text-lg font-bold leading-snug text-white">
                {matchingStory.title}
              </h2>
              <p className="text-xs text-white/70 leading-relaxed">
                অন্যান্য পত্রিকার কাভারেজ, কালানুক্রমিক টাইমলাইন ও ভিন্নমত পাশাপাশি তুলনা করুন।
              </p>
              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => onOpenStory(matchingStory.id)}
                className="w-full inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-xl bg-[#ffdd00] dark:bg-[#f0c43e] text-[#0b0d12] text-xs font-bold hover:opacity-90 transition-opacity cursor-pointer"
              >
                <span>স্টোরি বিশ্লেষণ দেখুন</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </motion.button>
            </div>
          )}
        </aside>
      </div>

      {/* Related Stories */}
      <section
        aria-label="সম্পর্কিত প্রতিবেদন"
        className="pt-10 border-t border-black/[0.1] dark:border-white/[0.1] space-y-6"
      >
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-editorial text-2xl font-bold text-[#0e111b] dark:text-[#f3f2ee]">
            আরও পড়ুন
          </h2>
          <span className="text-xs text-[#767d8d]">
            সম্পর্কিত সংবাদ ও বিশ্লেষণ
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {relatedArticles.map((rel, idx) => (
            <NewsCard
              key={rel.id}
              article={rel}
              index={idx}
              isSaved={savedIds.includes(rel.id)}
              onToggleSave={onToggleSave}
              onOpenArticle={onOpenArticle}
            />
          ))}
        </div>
      </section>
    </motion.article>
  );
}
