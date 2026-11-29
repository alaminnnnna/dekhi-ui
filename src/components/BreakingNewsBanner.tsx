import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Zap } from 'lucide-react';
import { Article } from '../types/news';

interface BreakingNewsBannerProps {
  articles: Article[];
  onSelectArticle: (article: Article) => void;
}

export function BreakingNewsBanner({
  articles,
  onSelectArticle,
}: BreakingNewsBannerProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (articles.length <= 1) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % articles.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [articles.length]);

  if (articles.length === 0) return null;

  const current = articles[index % articles.length];

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + articles.length) % articles.length);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % articles.length);
  };

  return (
    <section
      aria-label="সর্বশেষ গুরুত্বপূর্ণ সংবাদ"
      className="rounded-2xl bg-white dark:bg-[#13161f] dekhi-card-shadow px-3 py-2.5 sm:px-4 sm:py-3 flex items-center justify-between gap-3"
    >
      <div className="flex items-center gap-3 min-w-0 flex-1">
        <span className="inline-flex items-center gap-1.5 bg-[#ffdd00] dark:bg-[#f0c43e] text-[#0b0d12] text-[11px] font-bold px-2.5 py-1 rounded-full whitespace-nowrap shrink-0">
          <Zap className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
          <span>সর্বশেষ</span>
        </span>

        <div className="min-w-0 flex-1 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.button
              key={current.id}
              type="button"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => onSelectArticle(current)}
              className="group w-full text-left flex items-center gap-2 cursor-pointer min-h-[32px]"
            >
              <span className="text-[13px] sm:text-sm font-medium text-[#0e111b] dark:text-[#f3f2ee] group-hover:underline underline-offset-4 truncate">
                {current.title}
              </span>
              <span className="hidden md:inline text-xs text-[#767d8d] whitespace-nowrap shrink-0">
                · {current.source} · {current.publishedAt}
              </span>
              <ArrowUpRight
                className="w-3.5 h-3.5 text-[#5a6070] dark:text-[#a8aebc] shrink-0 opacity-70 group-hover:opacity-100 transition-opacity"
                aria-hidden="true"
              />
            </motion.button>
          </AnimatePresence>
        </div>
      </div>

      {articles.length > 1 && (
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="পূর্ববর্তী সংবাদ"
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#5a6070] dark:text-[#a8aebc] hover:text-[#0e111b] dark:hover:text-white hover:bg-[#f3f1eb] dark:hover:bg-[#1b1f2b] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-[11px] text-[#8b91a0] dark:text-[#767d8d] tabular-nums min-w-[28px] text-center">
            {index + 1}/{articles.length}
          </span>
          <button
            type="button"
            onClick={handleNext}
            aria-label="পরবর্তী সংবাদ"
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#5a6070] dark:text-[#a8aebc] hover:text-[#0e111b] dark:hover:text-white hover:bg-[#f3f1eb] dark:hover:bg-[#1b1f2b] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </section>
  );
}
