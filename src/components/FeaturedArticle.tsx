import { motion } from 'motion/react';
import { ArrowRight, Bookmark, Layers } from 'lucide-react';
import { Article } from '../types/news';
import { EditorialImage } from './EditorialImage';

interface FeaturedArticleProps {
  article: Article;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onOpenArticle: (article: Article) => void;
  storyId?: string;
  storySourceCount?: number;
  onOpenStory?: (storyId: string) => void;
}

export function FeaturedArticle({
  article,
  isSaved,
  onToggleSave,
  onOpenArticle,
  storyId,
  storySourceCount,
  onOpenStory,
}: FeaturedArticleProps) {
  const handlePrimaryClick = () => {
    if (storyId && onOpenStory) {
      onOpenStory(storyId);
    } else {
      onOpenArticle(article);
    }
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="group rounded-[28px] sm:rounded-[32px] bg-white dark:bg-[#13161f] dekhi-card-shadow overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
    >
      {/* Visual Anchor */}
      <button
        type="button"
        onClick={handlePrimaryClick}
        className="lg:col-span-7 relative overflow-hidden cursor-pointer text-left block focus-visible:outline-offset-[-4px]"
        aria-label={`পড়ুন: ${article.title}`}
      >
        <EditorialImage
          src={article.imageUrl}
          alt={article.title}
          category={article.category}
          aspectClassName="aspect-[16/10] lg:aspect-auto lg:h-full min-h-[240px] sm:min-h-[320px] lg:min-h-[420px]"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      </button>

      {/* Editorial Column */}
      <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
        <div className="space-y-4">
          {/* Unboxed Metadata Kicker */}
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#5a6070] dark:text-[#a8aebc]">
            <span className="font-semibold text-[#0e111b] dark:text-[#f0c43e]">
              শীর্ষ সংবাদ
            </span>
            <span aria-hidden="true">·</span>
            <span>{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.source}</span>
            <span aria-hidden="true">·</span>
            <span>{article.publishedAt}</span>
          </div>

          {/* Headline */}
          <button
            type="button"
            onClick={handlePrimaryClick}
            className="text-left block cursor-pointer"
          >
            <h2 className="font-editorial text-[24px] sm:text-[28px] lg:text-[32px] font-bold leading-[1.28] text-[#0e111b] dark:text-[#f3f2ee] group-hover:underline decoration-black/25 dark:decoration-white/25 underline-offset-4 transition-colors">
              {article.title}
            </h2>
          </button>

          {/* Summary Deck */}
          <p className="text-[15px] leading-[1.7] text-[#5a6070] dark:text-[#a8aebc] line-clamp-4">
            {article.summary}
          </p>

          {storyId && onOpenStory && (
            <button
              type="button"
              onClick={() => onOpenStory(storyId)}
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#0e111b] dark:text-[#f0c43e] hover:underline underline-offset-4 cursor-pointer pt-1"
            >
              <Layers className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                স্টোরি ইন্টেলিজেন্স · {storySourceCount ?? 5}টি সূত্রের সমন্বিত টাইমলাইন ও বিশ্লেষণ
              </span>
            </button>
          )}
        </div>

        {/* Footer Attribution & Actions */}
        <div className="pt-5 border-t border-black/[0.08] dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[13px] font-semibold text-[#0e111b] dark:text-[#f3f2ee] truncate">
              {article.author}
            </p>
            <p className="text-xs text-[#767d8d] truncate">
              {article.readTime} · {article.readCountLabel}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => onToggleSave(article.id)}
              aria-label={isSaved ? 'বুকমার্ক সরান' : 'সংবাদ সংরক্ষণ করুন'}
              aria-pressed={isSaved}
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                isSaved
                  ? 'bg-[#ffdd00] dark:bg-[#f0c43e] text-[#0b0d12]'
                  : 'bg-[#f3f1eb] dark:bg-[#1b1f2b] text-[#5a6070] dark:text-[#a8aebc] hover:text-[#0e111b] dark:hover:text-white hover:bg-[#e7e4dc] dark:hover:bg-[#252a3a]'
              }`}
            >
              <Bookmark
                className={`w-[17px] h-[17px] ${isSaved ? 'fill-current' : ''}`}
                strokeWidth={1.9}
              />
            </motion.button>

            {storyId && onOpenStory ? (
              <>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => onOpenArticle(article)}
                  className="inline-flex items-center min-h-[42px] px-4 py-2 rounded-full bg-[#f3f1eb] dark:bg-[#1b1f2b] text-[#0e111b] dark:text-[#f3f2ee] text-xs font-medium hover:bg-[#e7e4dc] dark:hover:bg-[#252a3a] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  মূল নিবন্ধ
                </motion.button>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => onOpenStory(storyId)}
                  className="inline-flex items-center gap-1.5 min-h-[42px] px-4.5 py-2 rounded-full bg-[#0e111b] dark:bg-[#f0c43e] text-white dark:text-[#0b0d12] text-xs font-semibold hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>স্টোরি বিশ্লেষণ</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </motion.button>
              </>
            ) : (
              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => onOpenArticle(article)}
                className="inline-flex items-center gap-2 min-h-[42px] px-5 py-2 rounded-full bg-[#0e111b] dark:bg-[#f0c43e] text-white dark:text-[#0b0d12] text-[13px] font-semibold hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>পুরো প্রতিবেদন</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </motion.button>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
