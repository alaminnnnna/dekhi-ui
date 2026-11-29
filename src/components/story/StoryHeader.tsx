import { ArrowLeft, RefreshCw } from 'lucide-react';
import { motion } from 'motion/react';
import { StoryIntelligence } from '../../types/story';
import { EditorialImage } from '../EditorialImage';

export interface StorySectionNavItem {
  id: string;
  label: string;
}

interface StoryHeaderProps {
  story: StoryIntelligence;
  onBack: () => void;
  onRefreshSkeleton: () => void;
  sections: StorySectionNavItem[];
  activeSectionId: string;
  onJumpToSection: (sectionId: string) => void;
}

export function StoryHeader({
  story,
  onBack,
  onRefreshSkeleton,
  sections,
  activeSectionId,
  onJumpToSection,
}: StoryHeaderProps) {
  return (
    <header className="space-y-6 sm:space-y-8">
      {/* Top Action Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <motion.button
          type="button"
          whileTap={{ scale: 0.96 }}
          onClick={onBack}
          className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-full bg-white dark:bg-[#13161f] dekhi-hairline text-[13px] font-medium text-[#0e111b] dark:text-[#f3f2ee] hover:bg-[#f3f1eb] dark:hover:bg-[#1b1f2b] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>ফিরে যান</span>
        </motion.button>

        <div className="flex items-center gap-3">
          {story.isDemoContent && (
            <span className="text-xs text-[#767d8d]">
              নমুনা ডেমো সংকলন
            </span>
          )}
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={onRefreshSkeleton}
            className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-full bg-white dark:bg-[#13161f] dekhi-hairline text-xs font-medium text-[#5a6070] dark:text-[#a8aebc] hover:text-[#0e111b] dark:hover:text-[#f3f2ee] hover:bg-[#f3f1eb] dark:hover:bg-[#1b1f2b] transition-colors cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>বিশ্লেষণ রিফ্রেশ</span>
          </motion.button>
        </div>
      </div>

      {/* Editorial Title & Metadata */}
      <div className="max-w-4xl space-y-5">
        <div className="flex flex-wrap items-center gap-2 text-xs sm:text-[13px] text-[#5a6070] dark:text-[#a8aebc]">
          <span className="font-semibold text-[#0b0d12] bg-[#ffdd00] dark:bg-[#f0c43e] px-2.5 py-0.5 rounded-full">
            স্টোরি ইন্টেলিজেন্স
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-semibold text-[#0e111b] dark:text-[#f3f2ee]">
            {story.category}
          </span>
          <span aria-hidden="true">·</span>
          <span>প্রথম প্রকাশ {story.firstReportedDate}</span>
        </div>

        <h1 className="font-editorial text-[28px] sm:text-[38px] lg:text-[44px] font-bold leading-[1.2] text-[#0e111b] dark:text-[#f3f2ee]">
          {story.title}
        </h1>

        <p className="text-[16px] sm:text-[18px] leading-[1.68] text-[#5a6070] dark:text-[#a8aebc] max-w-3xl">
          {story.contextualDescription}
        </p>

        {/* Restrained Typographic Metadata Strip */}
        <dl className="pt-5 border-t border-black/[0.1] dark:border-white/[0.1] grid grid-cols-2 sm:grid-cols-4 gap-y-4 gap-x-6">
          <div>
            <dt className="text-[11px] font-medium text-[#767d8d]">
              প্রথম প্রতিবেদন
            </dt>
            <dd className="text-sm font-semibold text-[#0e111b] dark:text-[#f3f2ee] mt-0.5 tabular-nums">
              {story.firstReportedDate}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-medium text-[#767d8d]">
              সর্বশেষ হালনাগাদ
            </dt>
            <dd className="text-sm font-semibold text-[#0e111b] dark:text-[#f3f2ee] mt-0.5">
              {story.latestUpdate}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-medium text-[#767d8d]">
              সংবাদসূত্র
            </dt>
            <dd className="text-sm font-semibold text-[#0e111b] dark:text-[#f3f2ee] mt-0.5 tabular-nums">
              {story.sourceCount}টি পত্রিকা
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-medium text-[#767d8d]">
              সংশ্লিষ্ট প্রতিবেদন
            </dt>
            <dd className="text-sm font-semibold text-[#0e111b] dark:text-[#f3f2ee] mt-0.5 tabular-nums">
              {story.articleCount}টি নিবন্ধ
            </dd>
          </div>
        </dl>
      </div>

      {/* Hero Photograph */}
      {story.imageUrl && (
        <figure className="space-y-2">
          <div className="rounded-[24px] sm:rounded-[32px] overflow-hidden dekhi-card-shadow">
            <EditorialImage
              src={story.imageUrl}
              alt={story.title}
              category={story.category}
              aspectClassName="aspect-[16/9] sm:aspect-[21/9]"
              priority
            />
          </div>
          {story.imageCaption && (
            <figcaption className="text-xs text-[#767d8d] px-1">
              {story.imageCaption}
            </figcaption>
          )}
        </figure>
      )}

      {/* Sticky Editorial Section Jump Rail */}
      <nav
        aria-label="স্টোরি বিভাগ নেভিগেশন"
        className="sticky top-14 md:top-0 z-20 -mx-4 px-4 sm:mx-0 sm:px-0 py-2.5 bg-[#faf9f5]/92 dark:bg-[#0b0d12]/92 backdrop-blur-md border-b border-black/[0.08] dark:border-white/[0.08]"
      >
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {sections.map((section) => {
            const isActive = activeSectionId === section.id;
            return (
              <button
                key={section.id}
                type="button"
                onClick={() => onJumpToSection(section.id)}
                className={`min-h-[36px] px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#0e111b] dark:bg-[#f0c43e] text-white dark:text-[#0b0d12]'
                    : 'text-[#5a6070] dark:text-[#a8aebc] hover:text-[#0e111b] dark:hover:text-[#f3f2ee] hover:bg-black/[0.05] dark:hover:bg-white/[0.06]'
                }`}
              >
                {section.label}
              </button>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
