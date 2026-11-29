import { motion } from 'motion/react';
import { ArrowUpRight, GitBranch } from 'lucide-react';
import { RelatedStoryLink } from '../../types/story';

interface StoryRelatedGraphProps {
  currentStoryTitle: string;
  relatedStories: RelatedStoryLink[];
  onOpenRelated: (link: RelatedStoryLink) => void;
}

export function StoryRelatedGraph({
  currentStoryTitle,
  relatedStories,
  onOpenRelated,
}: StoryRelatedGraphProps) {
  if (relatedStories.length === 0) return null;

  return (
    <motion.section
      id="story-related"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      aria-label="সম্পর্কিত ঘটনা ও পরম্পরা"
      className="space-y-6 scroll-mt-32"
    >
      <div className="pb-3 border-b border-black/[0.08] dark:border-white/[0.08]">
        <h2 className="font-editorial text-2xl sm:text-[26px] font-bold text-[#0e111b] dark:text-[#f3f2ee] flex items-center gap-2">
          <GitBranch
            className="w-5 h-5 text-[#0e111b] dark:text-[#f0c43e]"
            aria-hidden="true"
          />
          <span>সম্পর্কিত ঘটনা ও সংযোগ মানচিত্র</span>
        </h2>
        <p className="text-xs sm:text-[13px] text-[#5a6070] dark:text-[#a8aebc] mt-1">
          মূল ঘটনার সাথে অন্যান্য প্রতিবেদন ও উন্নয়নের বিষয়গত সম্পর্ক
        </p>
      </div>

      {/* Editorial Relationship Diagram + Interactive Cards */}
      <div className="rounded-3xl bg-white dark:bg-[#13161f] dekhi-card-shadow p-5 sm:p-8 space-y-6">
        {/* Central Story Anchor Node */}
        <div className="flex flex-col lg:flex-row lg:items-center gap-6">
          <div className="lg:w-[32%] rounded-2xl bg-[#0e111b] dark:bg-[#1b1f2b] dark:border dark:border-[#f0c43e]/30 text-white p-5 space-y-2 shrink-0">
            <span className="text-[11px] font-semibold text-[#ffdd00] dark:text-[#f0c43e]">
              মূল অনুসন্ধান
            </span>
            <h3 className="font-editorial text-base sm:text-lg font-bold leading-snug text-white">
              {currentStoryTitle}
            </h3>
          </div>

          {/* Connector Line (Desktop) */}
          <div className="hidden lg:flex items-center shrink-0" aria-hidden="true">
            <div className="w-8 h-[1.5px] bg-black/25 dark:bg-white/25" />
            <div className="w-2 h-2 rounded-full bg-[#ffdd00] dark:bg-[#f0c43e] border border-black dark:border-[#0b0d12]" />
          </div>

          {/* Connected Related Event Nodes */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
            {relatedStories.map((rel) => (
              <button
                key={rel.id}
                type="button"
                onClick={() => onOpenRelated(rel)}
                className="group text-left rounded-2xl bg-[#faf9f5] dark:bg-[#181c28] dekhi-hairline p-4 sm:p-5 hover:bg-[#f3f1eb] dark:hover:bg-[#1f2433] transition-colors flex items-start justify-between gap-4 cursor-pointer"
              >
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-semibold text-[#0b0d12] bg-[#ffdd00]/80 dark:bg-[#f0c43e] px-2.5 py-0.5 rounded-full">
                      {rel.relationship}
                    </span>
                    <span className="text-[#767d8d]">
                      {rel.publishedAt}
                    </span>
                  </div>
                  <h4 className="font-editorial text-[16px] font-bold text-[#0e111b] dark:text-[#f3f2ee] group-hover:underline underline-offset-4 leading-snug">
                    {rel.title}
                  </h4>
                  <p className="text-[13px] text-[#5a6070] dark:text-[#a8aebc] leading-relaxed">
                    {rel.summary}
                  </p>
                </div>

                <ArrowUpRight
                  className="w-4 h-4 text-[#767d8d] group-hover:text-[#0e111b] dark:group-hover:text-[#f0c43e] shrink-0 mt-1 transition-colors"
                  aria-hidden="true"
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
