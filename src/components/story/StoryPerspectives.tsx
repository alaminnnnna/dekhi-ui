import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, Quote } from 'lucide-react';
import { PerspectiveType, StoryPerspectiveItem } from '../../types/story';

interface StoryPerspectivesProps {
  perspectives: StoryPerspectiveItem[];
}

export function StoryPerspectives({ perspectives }: StoryPerspectivesProps) {
  const [selectedType, setSelectedType] = useState<'সব' | PerspectiveType>('সব');

  const availableTypes = useMemo(
    () => Array.from(new Set(perspectives.map((p) => p.type))),
    [perspectives]
  );

  const filtered = useMemo(() => {
    if (selectedType === 'সব') return perspectives;
    return perspectives.filter((p) => p.type === selectedType);
  }, [perspectives, selectedType]);

  return (
    <motion.section
      id="story-perspectives"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      aria-label="বহুমুখী দৃষ্টিভঙ্গি"
      className="space-y-6 scroll-mt-32"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3 border-b border-black/[0.08] dark:border-white/[0.08]">
        <div>
          <h2 className="font-editorial text-2xl sm:text-[26px] font-bold text-[#0e111b] dark:text-[#f3f2ee]">
            বিভিন্ন পক্ষের বক্তব্য ও দৃষ্টিভঙ্গি
          </h2>
          <p className="text-xs sm:text-[13px] text-[#5a6070] dark:text-[#a8aebc] mt-1">
            সংবাদমাধ্যমে প্রকাশিত বক্তব্যের পাশাপাশি dekhi-এর স্বাধীনভাবে যাচাইকৃত প্রেক্ষাপট
          </p>
        </div>
      </div>

      {/* Perspective Filter Controls */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        <button
          type="button"
          onClick={() => setSelectedType('সব')}
          aria-pressed={selectedType === 'সব'}
          className={`min-h-[38px] px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
            selectedType === 'সব'
              ? 'bg-[#0e111b] dark:bg-[#f0c43e] text-white dark:text-[#0b0d12]'
              : 'bg-white dark:bg-[#13161f] dekhi-hairline text-[#5a6070] dark:text-[#a8aebc] hover:text-[#0e111b] dark:hover:text-[#f3f2ee]'
          }`}
        >
          সব দৃষ্টিভঙ্গি ({perspectives.length})
        </button>
        {availableTypes.map((type) => (
          <button
            key={type}
            type="button"
            onClick={() => setSelectedType(type)}
            aria-pressed={selectedType === type}
            className={`min-h-[38px] px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              selectedType === type
                ? 'bg-[#0e111b] dark:bg-[#f0c43e] text-white dark:text-[#0b0d12]'
                : 'bg-white dark:bg-[#13161f] dekhi-hairline text-[#5a6070] dark:text-[#a8aebc] hover:text-[#0e111b] dark:hover:text-[#f3f2ee]'
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Perspectives Comparison List */}
      <div className="space-y-4">
        <AnimatePresence mode="popLayout">
          {filtered.map((item) => (
            <motion.article
              layout
              key={item.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-3xl bg-white dark:bg-[#13161f] dekhi-card-shadow overflow-hidden grid grid-cols-1 lg:grid-cols-12"
            >
              {/* Left: What the Source Reports */}
              <div className="lg:col-span-7 p-6 space-y-3 border-b lg:border-b-0 lg:border-r border-black/[0.08] dark:border-white/[0.08]">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#5a6070] dark:text-[#a8aebc]">
                  <span className="font-semibold text-[#0e111b] dark:text-[#f0c43e]">
                    {item.type}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{item.source}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.publishedAt}</span>
                </div>

                <div>
                  <h3 className="font-editorial text-base font-bold text-[#0e111b] dark:text-[#f3f2ee]">
                    {item.speaker}
                  </h3>
                  <p className="text-xs text-[#767d8d]">
                    {item.role}
                  </p>
                </div>

                <div className="flex items-start gap-2.5 pt-1">
                  <Quote
                    className="w-4 h-4 text-[#767d8d] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <p className="text-[14.5px] leading-[1.72] text-[#0e111b] dark:text-[#e6e4dc]">
                    {item.reportedClaim}
                  </p>
                </div>
              </div>

              {/* Right: What dekhi Has Independently Established */}
              <div className="lg:col-span-5 p-6 bg-[#faf9f5]/80 dark:bg-[#171a24] flex flex-col justify-center space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#0e111b] dark:text-[#f0c43e]">
                  <CheckCircle2
                    className="w-3.5 h-3.5 text-[#0e111b] dark:text-[#f0c43e] shrink-0"
                    aria-hidden="true"
                  />
                  <span>dekhi যাচাইকৃত প্রেক্ষাপট</span>
                </div>
                <p className="text-[13.5px] leading-[1.7] text-[#5a6070] dark:text-[#a8aebc]">
                  {item.dekhiContext}
                </p>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
    </motion.section>
  );
}
