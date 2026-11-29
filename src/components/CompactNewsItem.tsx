import { motion } from 'motion/react';
import { Bookmark } from 'lucide-react';
import { Article } from '../types/news';

interface CompactNewsItemProps {
  article: Article;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onOpenArticle: (article: Article) => void;
  indexNumber?: string;
}

export function CompactNewsItem({
  article,
  isSaved,
  onToggleSave,
  onOpenArticle,
  indexNumber,
}: CompactNewsItemProps) {
  return (
    <article className="group py-4 sm:py-5 border-b border-black/[0.08] dark:border-white/[0.08] last:border-b-0 flex items-start justify-between gap-4">
      <div className="flex items-start gap-3.5 sm:gap-4 min-w-0 flex-1">
        {indexNumber && (
          <span
            className="text-sm font-semibold tabular-nums text-[#8b91a0] dark:text-[#767d8d] pt-0.5 shrink-0 select-none"
            aria-hidden="true"
          >
            {indexNumber}
          </span>
        )}

        <div className="min-w-0 flex-1 space-y-1.5">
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
            <h3 className="font-editorial text-[16px] sm:text-[17px] font-bold leading-[1.4] text-[#0e111b] dark:text-[#f3f2ee] group-hover:underline decoration-black/30 dark:decoration-white/30 underline-offset-4">
              {article.title}
            </h3>
          </button>

          <p className="text-[13px] leading-[1.6] text-[#5a6070] dark:text-[#a8aebc] line-clamp-2">
            {article.summary}
          </p>
        </div>
      </div>

      <motion.button
        type="button"
        whileTap={{ scale: 0.9 }}
        onClick={() => onToggleSave(article.id)}
        aria-label={isSaved ? 'বুকমার্ক সরান' : 'সংবাদ সংরক্ষণ করুন'}
        aria-pressed={isSaved}
        className={`w-11 h-11 rounded-full flex items-center justify-center transition-colors shrink-0 cursor-pointer ${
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
    </article>
  );
}
