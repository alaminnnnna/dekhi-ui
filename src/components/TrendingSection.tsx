import { ArrowUpRight, TrendingUp } from 'lucide-react';
import { Article } from '../types/news';

interface TrendingSectionProps {
  articles: Article[];
  onOpenArticle: (article: Article) => void;
  title?: string;
}

const BENGALI_DIGITS = ['০১', '০২', '০৩', '০৪', '০৫', '০৬', '০৭', '০৮'];

export function TrendingSection({
  articles,
  onOpenArticle,
  title = 'সর্বাধিক পঠিত ও আলোচিত',
}: TrendingSectionProps) {
  return (
    <section
      aria-label={title}
      className="rounded-3xl bg-white dark:bg-[#13161f] dekhi-card-shadow p-5 sm:p-6 space-y-4"
    >
      <div className="flex items-center justify-between gap-3 pb-3 border-b border-black/[0.08] dark:border-white/[0.08]">
        <div className="flex items-center gap-2">
          <span className="w-7 h-7 rounded-full bg-[#ffdd00] dark:bg-[#f0c43e] flex items-center justify-center shrink-0">
            <TrendingUp className="w-4 h-4 text-[#0b0d12]" strokeWidth={2.2} />
          </span>
          <h2 className="font-editorial text-lg font-bold text-[#0e111b] dark:text-[#f3f2ee]">
            {title}
          </h2>
        </div>
        <span className="text-xs text-[#8b91a0] dark:text-[#767d8d]">
          আজকের নির্বাচন
        </span>
      </div>

      <ol className="divide-y divide-black/[0.07] dark:divide-white/[0.07]">
        {articles.map((article, idx) => (
          <li key={article.id} className="py-3.5 first:pt-1 last:pb-1">
            <button
              type="button"
              onClick={() => onOpenArticle(article)}
              className="group w-full text-left flex items-start gap-3.5 cursor-pointer min-h-[44px]"
            >
              <span className="text-base font-bold tabular-nums text-[#8b91a0] dark:text-[#767d8d] group-hover:text-[#0e111b] dark:group-hover:text-[#f0c43e] transition-colors pt-0.5 shrink-0">
                {BENGALI_DIGITS[idx] ?? `0${idx + 1}`}
              </span>

              <div className="min-w-0 flex-1 space-y-1">
                <h3 className="font-editorial text-[15px] font-semibold leading-[1.42] text-[#0e111b] dark:text-[#f3f2ee] group-hover:underline underline-offset-4">
                  {article.title}
                </h3>
                <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#767d8d]">
                  <span>{article.source}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readCountLabel}</span>
                </div>
              </div>

              <ArrowUpRight
                className="w-4 h-4 text-[#8b91a0] dark:text-[#767d8d] group-hover:text-[#0e111b] dark:group-hover:text-white shrink-0 mt-1 transition-colors"
                aria-hidden="true"
              />
            </button>
          </li>
        ))}
      </ol>
    </section>
  );
}
