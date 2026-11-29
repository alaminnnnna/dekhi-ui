import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import { SourceName } from '../../types/news';
import { StoryOverviewBlock } from '../../types/story';

interface StoryOverviewProps {
  overview: StoryOverviewBlock;
  onHighlightSource: (source: SourceName) => void;
}

export function StoryOverview({
  overview,
  onHighlightSource,
}: StoryOverviewProps) {
  const blocks = [
    {
      index: '০১',
      title: 'কী ঘটেছে?',
      subtitle: 'মূল ঘটনা',
      data: overview.whatHappened,
    },
    {
      index: '০২',
      title: 'এখন পর্যন্ত কী জানা গেছে?',
      subtitle: 'প্রতিষ্ঠিত তথ্য',
      data: overview.whatIsKnown,
    },
    {
      index: '০৩',
      title: 'সম্প্রতি কী বদলেছে?',
      subtitle: 'নতুন মোড়',
      data: overview.whatChangedRecently,
    },
    {
      index: '০৪',
      title: 'এটি কেন গুরুত্বপূর্ণ?',
      subtitle: 'সামগ্রিক প্রভাব',
      data: overview.whyItMatters,
    },
  ];

  return (
    <motion.section
      id="story-overview"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      aria-label="স্টোরি সারসংক্ষেপ"
      className="space-y-6 scroll-mt-32"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-3 border-b border-black/[0.08] dark:border-white/[0.08]">
        <div>
          <h2 className="font-editorial text-2xl sm:text-[26px] font-bold text-[#0e111b] dark:text-[#f3f2ee]">
            ঘটনার সারসংক্ষেপ
          </h2>
          <p className="text-xs sm:text-[13px] text-[#5a6070] dark:text-[#a8aebc] mt-1 flex items-center gap-1.5">
            <Sparkles
              className="w-3.5 h-3.5 text-[#0e111b] dark:text-[#f0c43e] shrink-0"
              aria-hidden="true"
            />
            <span>
              এআই-সংকলিত সম্পাদকীয় সারসংক্ষেপ — প্রতিটি দাবি মূল প্রতিবেদনের সাথে সংযুক্ত
            </span>
          </p>
        </div>
      </div>

      <div className="rounded-3xl bg-white dark:bg-[#13161f] dekhi-card-shadow divide-y divide-black/[0.08] dark:divide-white/[0.08]">
        <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-black/[0.08] dark:divide-white/[0.08]">
          {blocks.slice(0, 2).map((block) => (
            <div key={block.index} className="p-6 sm:p-7 space-y-3">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-editorial text-lg font-bold text-[#0e111b] dark:text-[#f3f2ee]">
                  <span className="text-xs font-sans tabular-nums text-[#767d8d] mr-2">
                    {block.index}.
                  </span>
                  {block.title}
                </h3>
                <span className="text-[11px] text-[#767d8d]">
                  {block.subtitle}
                </span>
              </div>
              <p className="text-[15px] leading-[1.75] text-[#0e111b] dark:text-[#e6e4dc]">
                {block.data.text}
              </p>
              <div className="pt-1 flex flex-wrap items-center gap-1.5 text-xs text-[#5a6070] dark:text-[#a8aebc]">
                <span className="text-[#767d8d]">সূত্র:</span>
                {block.data.supportingSources.map((src, idx) => (
                  <span key={src} className="inline-flex items-center">
                    <button
                      type="button"
                      onClick={() => onHighlightSource(src)}
                      className="font-medium text-[#0e111b] dark:text-[#f0c43e] underline decoration-black/25 dark:decoration-[#f0c43e]/35 underline-offset-4 hover:decoration-black dark:hover:decoration-[#f0c43e] cursor-pointer"
                    >
                      {src}
                    </button>
                    {idx < block.data.supportingSources.length - 1 && (
                      <span className="mx-1.5 text-[#767d8d]" aria-hidden="true">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-black/[0.08] dark:divide-white/[0.08]">
          {blocks.slice(2, 4).map((block) => (
            <div key={block.index} className="p-6 sm:p-7 space-y-3">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-editorial text-lg font-bold text-[#0e111b] dark:text-[#f3f2ee]">
                  <span className="text-xs font-sans tabular-nums text-[#767d8d] mr-2">
                    {block.index}.
                  </span>
                  {block.title}
                </h3>
                <span className="text-[11px] text-[#767d8d]">
                  {block.subtitle}
                </span>
              </div>
              <p className="text-[15px] leading-[1.75] text-[#0e111b] dark:text-[#e6e4dc]">
                {block.data.text}
              </p>
              <div className="pt-1 flex flex-wrap items-center gap-1.5 text-xs text-[#5a6070] dark:text-[#a8aebc]">
                <span className="text-[#767d8d]">সূত্র:</span>
                {block.data.supportingSources.map((src, idx) => (
                  <span key={src} className="inline-flex items-center">
                    <button
                      type="button"
                      onClick={() => onHighlightSource(src)}
                      className="font-medium text-[#0e111b] dark:text-[#f0c43e] underline decoration-black/25 dark:decoration-[#f0c43e]/35 underline-offset-4 hover:decoration-black dark:hover:decoration-[#f0c43e] cursor-pointer"
                    >
                      {src}
                    </button>
                    {idx < block.data.supportingSources.length - 1 && (
                      <span className="mx-1.5 text-[#767d8d]" aria-hidden="true">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
