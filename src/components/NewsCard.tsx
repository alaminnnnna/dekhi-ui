import { motion } from 'motion/react';
import { Bookmark } from 'lucide-react';
import { Article } from '../types/news';
import { EditorialImage } from './EditorialImage';

interface NewsCardProps {
  article: Article;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onOpenArticle: (article: Article) => void;
  index?: number;
}

export function NewsCard({
  article,
  isSaved,
  onToggleSave,
  onOpenArticle,
  index = 0,
}: NewsCardProps) {
  const hasImage = Boolean(article.imageUrl);

  return (
    <motion.article
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.26,
        delay: Math.min(index * 0.035, 0.14),
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{ y: -2 }}
      className="group rounded-3xl bg-white dark:bg-[#13161f] dekhi-card-shadow overflow-hidden flex flex-col justify-between transition-shadow duration-200 hover:shadow-[0_12px_32px_-16px_rgba(0,0,0,0.16)] dark:hover:shadow-[0_12px_32px_-16px_rgba(0,0,0,0.55)]"
    >
      <div>
        {hasImage ? (
          <button
            type="button"
            onClick={() => onOpenArticle(article)}
            className="w-full block overflow-hidden cursor-pointer text-left"
            aria-label={`পড়ুন: ${article.title}`}
          >
            <EditorialImage
              src={article.imageUrl}
              alt={article.title}
              category={article.category}
              aspectClassName="aspect-[4/3]"
            />
          </button>
        ) : (
          <div className="px-5 pt-5">
            <div
              className="h-[2px] w-10 bg-[#ffdd00] dark:bg-[#f0c43e] rounded-full"
              aria-hidden="true"
            />
          </div>
        )}

        <div className="p-5 sm:p-6 space-y-3">
          {/* Unboxed Metadata */}
          <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#5a6070] dark:text-[#a8aebc]">
            <span className="font-medium text-[#0e111b] dark:text-[#f0c43e]">
              {article.category}
            </span>
            <span aria-hidden="true">·</span>
            <span>{article.source}</span>
            <span aria-hidden="true">·</span>
            <span>{article.publishedAt}</span>
          </div>

          <button
            type="button"
            onClick={() => onOpenArticle(article)}
            className="text-left block w-full cursor-pointer"
          >
            <h3
              className={`font-editorial font-bold leading-[1.35] text-[#0e111b] dark:text-[#f3f2ee] group-hover:underline decoration-black/25 dark:decoration-white/25 underline-offset-4 ${
                hasImage ? 'text-[18px] sm:text-[19px]' : 'text-[20px] sm:text-[21px]'
              }`}
            >
              {article.title}
            </h3>
          </button>

          <p className="text-[14px] leading-[1.65] text-[#5a6070] dark:text-[#a8aebc] line-clamp-3">
            {article.summary}
          </p>

          {!hasImage && article.pullQuote && (
            <p className="pt-2 text-[13px] italic text-[#767d8d] line-clamp-2">
              “{article.pullQuote}”
            </p>
          )}
        </div>
      </div>

      {/* Card Footer */}
      <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-black/[0.06] dark:border-white/[0.07] flex items-center justify-between gap-3">
        <span className="text-xs text-[#767d8d] truncate">
          {article.author} · {article.readTime}
        </span>

        <motion.button
          type="button"
          whileTap={{ scale: 0.9 }}
          onClick={() => onToggleSave(article.id)}
          aria-label={isSaved ? 'বুকমার্ক সরান' : 'সংবাদ সংরক্ষণ করুন'}
          aria-pressed={isSaved}
          className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors shrink-0 cursor-pointer ${
            isSaved
              ? 'bg-[#ffdd00] dark:bg-[#f0c43e] text-[#0b0d12]'
              : 'text-[#5a6070] dark:text-[#a8aebc] hover:text-[#0e111b] dark:hover:text-white hover:bg-[#f3f1eb] dark:hover:bg-[#1b1f2b]'
          }`}
        >
          <Bookmark
            className={`w-[17px] h-[17px] ${isSaved ? 'fill-current' : ''}`}
            strokeWidth={1.85}
          />
        </motion.button>
      </div>
    </motion.article>
  );
}
