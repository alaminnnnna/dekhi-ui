import { ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';
import { Article } from '../types/news';
import { EditorialImage } from './EditorialImage';

interface ArticleHeaderProps {
  article: Article;
  onBack: () => void;
  onSelectCategory: (category: Article['category']) => void;
}

export function ArticleHeader({
  article,
  onBack,
  onSelectCategory,
}: ArticleHeaderProps) {
  return (
    <header className="space-y-6 sm:space-y-8">
      {/* Top Reader Breadcrumb */}
      <div className="flex items-center justify-between gap-4">
        <motion.button
          type="button"
          whileTap={{ scale: 0.96 }}
          onClick={onBack}
          className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full bg-white dark:bg-[#13161f] dekhi-hairline text-[13px] font-medium text-[#0e111b] dark:text-[#f3f2ee] hover:bg-[#f3f1eb] dark:hover:bg-[#1b1f2b] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>ফিরে যান</span>
        </motion.button>

        <button
          type="button"
          onClick={() => onSelectCategory(article.category)}
          className="text-xs font-semibold text-[#0e111b] dark:text-[#f0c43e] hover:underline underline-offset-4 cursor-pointer min-h-[40px] px-2"
        >
          {article.category} বিভাগে সব খবর
        </button>
      </div>

      {/* Editorial Headline Block */}
      <div className="max-w-3xl lg:max-w-none space-y-5">
        <div className="flex flex-wrap items-center gap-2 text-xs sm:text-[13px] text-[#5a6070] dark:text-[#a8aebc]">
          <span className="font-semibold text-[#0e111b] dark:text-[#f0c43e]">
            {article.category}
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-medium text-[#0e111b] dark:text-[#f3f2ee]">
            {article.source}
          </span>
          <span aria-hidden="true">·</span>
          <span>{article.publishedDate}</span>
          <span aria-hidden="true">·</span>
          <span>{article.publishedAt}</span>
          <span aria-hidden="true">·</span>
          <span>{article.readTime}</span>
        </div>

        <h1 className="font-editorial text-[28px] sm:text-[36px] lg:text-[44px] font-bold leading-[1.22] text-[#0e111b] dark:text-[#f3f2ee]">
          {article.title}
        </h1>

        <p className="text-[17px] sm:text-[19px] leading-[1.68] text-[#5a6070] dark:text-[#a8aebc] font-normal max-w-3xl">
          {article.summary}
        </p>

        {/* Author Attribution Line */}
        <div className="pt-4 border-t border-black/[0.08] dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-[#0e111b] dark:text-[#f3f2ee]">
              {article.author}
            </p>
            <p className="text-xs text-[#767d8d]">
              {article.authorRole}
            </p>
          </div>
          <span className="text-xs text-[#767d8d] tabular-nums">
            {article.readCountLabel}
          </span>
        </div>
      </div>

      {/* Hero Photograph */}
      {article.imageUrl && (
        <figure className="max-w-4xl lg:max-w-none space-y-2.5">
          <div className="rounded-[24px] sm:rounded-[32px] overflow-hidden dekhi-card-shadow">
            <EditorialImage
              src={article.imageUrl}
              alt={article.title}
              category={article.category}
              aspectClassName="aspect-[16/9]"
              priority
            />
          </div>
          {article.imageCaption && (
            <figcaption className="text-xs sm:text-[13px] text-[#767d8d] leading-relaxed px-1">
              {article.imageCaption}
            </figcaption>
          )}
        </figure>
      )}
    </header>
  );
}
