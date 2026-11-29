import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { SourceName } from '../../types/news';
import { StorySourceReport } from '../../types/story';

interface StorySourceCoverageProps {
  sources: StorySourceReport[];
  highlightedSource: SourceName | null;
  onSelectSource: (source: SourceName | null) => void;
  onOpenLinkedArticle: (articleId: string) => void;
}

const SEGMENT_TONES = [
  'bg-[#0e111b] dark:bg-[#f3f2ee] text-white dark:text-[#0b0d12]',
  'bg-[#343844] dark:bg-[#a8aebc] text-white dark:text-[#0b0d12]',
  'bg-[#646a7a] dark:bg-[#6e7585] text-white',
  'bg-[#9aa0ae] dark:bg-[#494f5d] text-black dark:text-white',
  'bg-[#ffdd00] dark:bg-[#f0c43e] text-[#0b0d12]',
];

export function StorySourceCoverage({
  sources,
  highlightedSource,
  onSelectSource,
  onOpenLinkedArticle,
}: StorySourceCoverageProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const activeReport =
    sources.find((s) => s.id === hoveredId) ??
    sources.find((s) => s.source === highlightedSource) ??
    sources[0];

  return (
    <motion.section
      id="story-sources"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      aria-label="সূত্র ও কাভারেজ বিশ্লেষণ"
      className="space-y-6 scroll-mt-32"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3 border-b border-black/[0.08] dark:border-white/[0.08]">
        <div>
          <h2 className="font-editorial text-2xl sm:text-[26px] font-bold text-[#0e111b] dark:text-[#f3f2ee]">
            সংবাদসূত্র ও কাভারেজ বিন্যাস
          </h2>
          <p className="text-xs sm:text-[13px] text-[#5a6070] dark:text-[#a8aebc] mt-1">
            প্রতিটি সংবাদমাধ্যমের প্রতিবেদনের পরিমাণ, সময় এবং স্বতন্ত্র তথ্য সংযোজন
          </p>
        </div>

        {highlightedSource && (
          <button
            type="button"
            onClick={() => onSelectSource(null)}
            className="text-xs font-medium text-[#0e111b] dark:text-[#f0c43e] underline underline-offset-4 cursor-pointer self-start sm:self-auto"
          >
            সব সূত্র দেখুন
          </button>
        )}
      </div>

      {/* Editorial Coverage Distribution Visualization */}
      <div className="rounded-3xl bg-white dark:bg-[#13161f] dekhi-card-shadow p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold text-[#0e111b] dark:text-[#f3f2ee]">
            কাভারেজ অনুপাত (প্রতিবেদনের সংখ্যা অনুযায়ী)
          </span>
          {activeReport && (
            <span className="text-xs text-[#5a6070] dark:text-[#a8aebc] tabular-nums">
              {activeReport.source}: {activeReport.articleCount}টি নিবন্ধ ({activeReport.coverageShare}%)
            </span>
          )}
        </div>

        {/* Interactive Stacked Distribution Bar */}
        <div
          className="h-3.5 w-full rounded-full overflow-hidden flex gap-0.5 bg-[#f2f1ec] dark:bg-[#1b1f2b]"
          role="list"
          aria-label="পত্রিকাভিত্তিক কাভারেজ বণ্টন"
        >
          {sources.map((report, index) => {
            const isSelected =
              highlightedSource === report.source || hoveredId === report.id;
            return (
              <button
                key={report.id}
                type="button"
                role="listitem"
                onMouseEnter={() => setHoveredId(report.id)}
                onMouseLeave={() => setHoveredId(null)}
                onFocus={() => setHoveredId(report.id)}
                onClick={() =>
                  onSelectSource(
                    highlightedSource === report.source ? null : report.source
                  )
                }
                style={{ width: `${report.coverageShare}%` }}
                title={`${report.source}: ${report.coverageShare}% (${report.articleCount}টি প্রতিবেদন)`}
                aria-label={`${report.source}: ${report.coverageShare}% কাভারেজ`}
                className={`h-full transition-opacity duration-150 cursor-pointer ${
                  SEGMENT_TONES[index % SEGMENT_TONES.length]
                } ${
                  highlightedSource && !isSelected ? 'opacity-35' : 'opacity-100'
                }`}
              />
            );
          })}
        </div>

        {/* Horizontal Compact Source Legend */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1">
          {sources.map((report, index) => {
            const isSelected = highlightedSource === report.source;
            return (
              <button
                key={report.id}
                type="button"
                onClick={() =>
                  onSelectSource(isSelected ? null : report.source)
                }
                className={`inline-flex items-center gap-2 text-xs transition-opacity cursor-pointer ${
                  highlightedSource && !isSelected
                    ? 'opacity-45 hover:opacity-80'
                    : 'opacity-100'
                }`}
              >
                <span
                  className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                    SEGMENT_TONES[index % SEGMENT_TONES.length]
                      .split(' ')
                      .filter((cls) => cls.startsWith('bg-') || cls.startsWith('dark:bg-'))
                      .join(' ')
                  }`}
                  aria-hidden="true"
                />
                <span className="font-semibold text-[#0e111b] dark:text-[#f3f2ee]">
                  {report.source}
                </span>
                <span className="text-[#767d8d] tabular-nums">
                  {report.articleCount}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Source Comparison Rows: Vertical Stack on Phone, Grouped Hairline Rows on Tablet/Desktop */}
      <div className="flex flex-col gap-3.5 md:gap-0 md:rounded-3xl md:bg-white md:dark:bg-[#13161f] md:dekhi-card-shadow md:divide-y md:divide-black/[0.08] md:dark:divide-white/[0.08]">
        {sources.map((report) => {
          const isHighlighted = highlightedSource === report.source;
          return (
            <div
              key={report.id}
              className={`rounded-2xl md:rounded-none bg-white dark:bg-[#13161f] md:bg-transparent md:dark:bg-transparent dekhi-card-shadow md:shadow-none p-5 md:px-6 md:py-5 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-colors ${
                isHighlighted
                  ? 'bg-[#ffdd00]/18 dark:bg-[#f0c43e]/12 md:bg-[#ffdd00]/16 md:dark:bg-[#f0c43e]/12'
                  : ''
              }`}
            >
              <div className="space-y-1.5 min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-bold text-[#0e111b] dark:text-[#f0c43e]">
                    {report.source}
                  </span>
                  <span className="text-[#767d8d]" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-[#5a6070] dark:text-[#a8aebc]">
                    {report.publishedAt}
                  </span>
                  <span className="text-[#767d8d]" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-[#5a6070] dark:text-[#a8aebc] tabular-nums">
                    {report.articleCount}টি প্রতিবেদন
                  </span>
                </div>

                <h3 className="font-editorial text-[16px] font-bold text-[#0e111b] dark:text-[#f3f2ee] leading-snug">
                  {report.articleTitle}
                </h3>

                <p className="text-[13px] text-[#5a6070] dark:text-[#a8aebc] leading-relaxed">
                  {report.keyContribution}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0 pt-2 md:pt-0">
                {report.linkedArticleId && (
                  <button
                    type="button"
                    onClick={() => onOpenLinkedArticle(report.linkedArticleId!)}
                    className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-full bg-[#0e111b] dark:bg-[#f0c43e] text-white dark:text-[#0b0d12] text-xs font-medium hover:opacity-90 transition-opacity whitespace-nowrap cursor-pointer"
                  >
                    <span>প্রতিবেদন পড়ুন</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )}

                <a
                  href={report.originalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-full bg-[#f3f1eb] dark:bg-[#1b1f2b] text-[#0e111b] dark:text-[#f3f2ee] text-xs font-medium hover:bg-[#eae8e1] dark:hover:bg-[#252a3a] transition-colors whitespace-nowrap"
                >
                  <span>মূল লিংক</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </motion.section>
  );
}
