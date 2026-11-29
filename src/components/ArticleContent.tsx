import { ExternalLink } from 'lucide-react';
import { Article, ReadingFontSize } from '../types/news';

interface ArticleContentProps {
  article: Article;
  fontSize: ReadingFontSize;
}

const FONT_SIZE_CLASSES: Record<ReadingFontSize, string> = {
  sm: 'text-[16px] leading-[1.82]',
  md: 'text-[17.5px] sm:text-[18.5px] leading-[1.88]',
  lg: 'text-[19.5px] sm:text-[21px] leading-[1.92]',
};

export function ArticleContent({ article, fontSize }: ArticleContentProps) {
  const sizeClass = FONT_SIZE_CLASSES[fontSize];

  return (
    <div className="max-w-[68ch] mx-auto lg:mx-0 space-y-7">
      {article.content.map((paragraph, index) => (
        <div key={index} className="space-y-7">
          <p
            className={`text-[#0e111b] dark:text-[#eceae3] ${sizeClass} ${
              index === 0 ? 'editorial-drop-cap' : ''
            }`}
          >
            {paragraph}
          </p>

          {index === 1 && article.pullQuote && (
            <blockquote className="my-8 py-6 border-y border-black/[0.12] dark:border-white/[0.12] px-2 sm:px-6 text-center">
              <p className="font-editorial text-[20px] sm:text-[24px] font-semibold italic leading-[1.55] text-[#0e111b] dark:text-[#f3f2ee]">
                “{article.pullQuote}”
              </p>
            </blockquote>
          )}
        </div>
      ))}

      {/* Source Attribution Box */}
      <aside
        aria-label="মূল সংবাদ সূত্র"
        className="mt-10 rounded-3xl bg-white dark:bg-[#13161f] dekhi-card-shadow p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div className="space-y-1">
          <p className="text-xs text-[#767d8d]">
            মূল প্রকাশনা ও সূত্র
          </p>
          <p className="font-editorial text-base font-bold text-[#0e111b] dark:text-[#f3f2ee]">
            {article.source}
          </p>
          <p className="text-xs text-[#5a6070] dark:text-[#a8aebc]">
            প্রকাশকাল: {article.publishedDate} ({article.publishedAt})
          </p>
        </div>

        <a
          href={article.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-full bg-[#f3f1eb] dark:bg-[#1b1f2b] text-[13px] font-medium text-[#0e111b] dark:text-[#f3f2ee] hover:bg-[#ffdd00] dark:hover:bg-[#f0c43e] dark:hover:text-[#0b0d12] transition-colors whitespace-nowrap shrink-0"
        >
          <span>মূল পত্রিকা দেখুন</span>
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </aside>
    </div>
  );
}
