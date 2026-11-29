import { motion } from 'motion/react';
import { Scale } from 'lucide-react';
import { ConflictingClaim } from '../../types/story';

interface StoryConflictsProps {
  conflicts: ConflictingClaim[];
}

export function StoryConflicts({ conflicts }: StoryConflictsProps) {
  return (
    <motion.section
      id="story-conflicts"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      aria-label="ভিন্নমত ও তথ্যের পার্থক্য"
      className="space-y-6 scroll-mt-32"
    >
      <div className="pb-3 border-b border-black/[0.08] dark:border-white/[0.08]">
        <h2 className="font-editorial text-2xl sm:text-[26px] font-bold text-[#0e111b] dark:text-[#f3f2ee] flex items-center gap-2">
          <Scale
            className="w-5 h-5 text-[#0e111b] dark:text-[#f0c43e]"
            aria-hidden="true"
          />
          <span>ভিন্নমত ও তথ্যের পার্থক্য</span>
        </h2>
        <p className="text-xs sm:text-[13px] text-[#5a6070] dark:text-[#a8aebc] mt-1">
          একাধিক সূত্র ভিন্ন তথ্য বা অনুমান দিলে dekhi নিরপেক্ষভাবে উভয় দাবি পাশাপাশি উপস্থাপন করে
        </p>
      </div>

      {conflicts.length === 0 ? (
        <div className="rounded-3xl bg-white dark:bg-[#13161f] dekhi-card-shadow p-6 text-sm text-[#5a6070] dark:text-[#a8aebc]">
          এই ঘটনার ক্ষেত্রে প্রধান সংবাদমাধ্যমগুলোর তথ্যে এখন পর্যন্ত কোনো উল্লেখযোগ্য পরস্পরবিরোধী দাবি পাওয়া যায়নি।
        </div>
      ) : (
        <div className="space-y-5">
          {conflicts.map((conflict) => (
            <div
              key={conflict.id}
              className="rounded-3xl bg-[#fcfaf4] dark:bg-[#181510] border border-amber-900/15 dark:border-amber-400/20 overflow-hidden"
            >
              {/* Conflict Topic Header */}
              <div className="p-5 sm:p-6 border-b border-amber-900/12 dark:border-amber-400/15 space-y-1.5">
                <span className="text-[11px] font-semibold text-amber-900 dark:text-amber-300">
                  তথ্য তুলনা · সূত্রভেদে পার্থক্য
                </span>
                <h3 className="font-editorial text-lg sm:text-xl font-bold text-[#0e111b] dark:text-[#f3f2ee]">
                  {conflict.topic}
                </h3>
                <p className="text-[13.5px] leading-[1.65] text-[#5a6070] dark:text-[#a8aebc]">
                  {conflict.differenceSummary}
                </p>
              </div>

              {/* Side-by-Side Comparison (Vertical on Mobile, Two-Column on Tablet/Desktop) */}
              <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-amber-900/12 dark:divide-amber-400/15 bg-white dark:bg-[#13161f]">
                <div className="p-5 sm:p-6 space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-[#0e111b] dark:text-[#f0c43e]">
                      {conflict.claimA.source}
                    </span>
                    <span className="text-[#767d8d]">
                      {conflict.claimA.publishedAt}
                    </span>
                  </div>
                  <p className="text-[14.5px] leading-[1.7] text-[#0e111b] dark:text-[#e6e4dc]">
                    “{conflict.claimA.statement}”
                  </p>
                </div>

                <div className="p-5 sm:p-6 space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-[#0e111b] dark:text-[#f0c43e]">
                      {conflict.claimB.source}
                    </span>
                    <span className="text-[#767d8d]">
                      {conflict.claimB.publishedAt}
                    </span>
                  </div>
                  <p className="text-[14.5px] leading-[1.7] text-[#0e111b] dark:text-[#e6e4dc]">
                    “{conflict.claimB.statement}”
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </motion.section>
  );
}
