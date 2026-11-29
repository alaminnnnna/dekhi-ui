import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Check, Layers } from 'lucide-react';
import { CommonFact, InfoDeltaStatus, NewInformationItem } from '../../types/story';

interface StoryCommonAndNewInfoProps {
  commonFacts: CommonFact[];
  newInformation: NewInformationItem[];
}

const DELTA_LABELS: Record<
  InfoDeltaStatus,
  { label: string; styleClass: string }
> = {
  newly_reported: {
    label: 'নতুন তথ্য',
    styleClass: 'bg-[#ffdd00] dark:bg-[#f0c43e] text-[#0b0d12]',
  },
  updated: {
    label: 'হালনাগাদ',
    styleClass: 'bg-[#0e111b] dark:bg-[#f3f2ee] text-white dark:text-[#0b0d12]',
  },
  previously_reported: {
    label: 'পূর্বের তথ্য',
    styleClass: 'bg-[#efefec] dark:bg-[#1b1f2b] text-[#5a6070] dark:text-[#a8aebc]',
  },
  unverified: {
    label: 'অযাচাইকৃত',
    styleClass:
      'bg-amber-100/80 dark:bg-amber-950/50 text-amber-950 dark:text-amber-200 border border-amber-700/20 dark:border-amber-400/25',
  },
};

export function StoryCommonAndNewInfo({
  commonFacts,
  newInformation,
}: StoryCommonAndNewInfoProps) {
  const [deltaFilter, setDeltaFilter] = useState<'all' | InfoDeltaStatus>('all');

  const filteredDelta = useMemo(() => {
    if (deltaFilter === 'all') return newInformation;
    return newInformation.filter((item) => item.status === deltaFilter);
  }, [newInformation, deltaFilter]);

  return (
    <motion.section
      id="story-facts"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      aria-label="সর্বসম্মত তথ্য ও নতুন সংযোজন"
      className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start scroll-mt-32"
    >
      {/* Left: Common Information (Editorial Fact Brief) */}
      <div className="lg:col-span-6 space-y-5">
        <div className="pb-3 border-b border-black/[0.08] dark:border-white/[0.08]">
          <h2 className="font-editorial text-2xl font-bold text-[#0e111b] dark:text-[#f3f2ee]">
            সর্বসম্মত তথ্য
          </h2>
          <p className="text-xs sm:text-[13px] text-[#5a6070] dark:text-[#a8aebc] mt-1">
            একাধিক স্বাধীন সংবাদসূত্র যেসব মূল তথ্যে একমত হয়েছে
          </p>
        </div>

        <div className="rounded-3xl bg-white dark:bg-[#13161f] dekhi-card-shadow divide-y divide-black/[0.08] dark:divide-white/[0.08]">
          {commonFacts.map((fact) => (
            <div key={fact.id} className="p-5 sm:p-6 space-y-2.5">
              <div className="flex items-start gap-3">
                <span className="w-5 h-5 rounded-full bg-[#ffdd00] dark:bg-[#f0c43e] flex items-center justify-center shrink-0 mt-0.5">
                  <Check
                    className="w-3 h-3 text-[#0b0d12]"
                    strokeWidth={2.5}
                    aria-hidden="true"
                  />
                </span>
                <p className="text-[14.5px] font-medium leading-[1.7] text-[#0e111b] dark:text-[#f3f2ee]">
                  {fact.statement}
                </p>
              </div>
              <div className="pl-8 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#5a6070] dark:text-[#a8aebc]">
                <span className="font-medium text-[#0e111b] dark:text-[#f0c43e]">
                  {fact.agreeingSources.join(' · ')}
                </span>
                <span aria-hidden="true">—</span>
                <span className="text-[#767d8d]">
                  {fact.verificationNote}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right: New Information & Report Contributions */}
      <div className="lg:col-span-6 space-y-5">
        <div className="pb-3 border-b border-black/[0.08] dark:border-white/[0.08] flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="font-editorial text-2xl font-bold text-[#0e111b] dark:text-[#f3f2ee] flex items-center gap-2">
              <Layers
                className="w-5 h-5 text-[#0e111b] dark:text-[#f0c43e]"
                aria-hidden="true"
              />
              <span>নতুন তথ্য ও সংযোজন</span>
            </h2>
            <p className="text-xs sm:text-[13px] text-[#5a6070] dark:text-[#a8aebc] mt-1">
              প্রতিটি নতুন প্রতিবেদন পূর্বের তথ্যের সাথে কী যোগ করেছে
            </p>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
          <button
            type="button"
            onClick={() => setDeltaFilter('all')}
            aria-pressed={deltaFilter === 'all'}
            className={`min-h-[36px] px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              deltaFilter === 'all'
                ? 'bg-[#0e111b] dark:bg-[#f0c43e] text-white dark:text-[#0b0d12]'
                : 'bg-white dark:bg-[#13161f] dekhi-hairline text-[#5a6070] dark:text-[#a8aebc] hover:text-[#0e111b] dark:hover:text-[#f3f2ee]'
            }`}
          >
            সব ({newInformation.length})
          </button>
          {(Object.keys(DELTA_LABELS) as InfoDeltaStatus[]).map((statusKey) => {
            const count = newInformation.filter((n) => n.status === statusKey).length;
            if (count === 0) return null;
            return (
              <button
                key={statusKey}
                type="button"
                onClick={() => setDeltaFilter(statusKey)}
                aria-pressed={deltaFilter === statusKey}
                className={`min-h-[36px] px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  deltaFilter === statusKey
                    ? 'bg-[#0e111b] dark:bg-[#f0c43e] text-white dark:text-[#0b0d12]'
                    : 'bg-white dark:bg-[#13161f] dekhi-hairline text-[#5a6070] dark:text-[#a8aebc] hover:text-[#0e111b] dark:hover:text-[#f3f2ee]'
                }`}
              >
                {DELTA_LABELS[statusKey].label} ({count})
              </button>
            );
          })}
        </div>

        <div className="rounded-3xl bg-white dark:bg-[#13161f] dekhi-card-shadow divide-y divide-black/[0.08] dark:divide-white/[0.08]">
          {filteredDelta.map((item) => {
            const meta = DELTA_LABELS[item.status];
            return (
              <div key={item.id} className="p-5 sm:p-6 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${meta.styleClass}`}
                  >
                    {meta.label}
                  </span>
                  <span className="text-xs text-[#767d8d]">
                    {item.source} · {item.publishedAt}
                  </span>
                </div>
                <p className="text-[14.5px] leading-[1.7] text-[#0e111b] dark:text-[#f3f2ee]">
                  {item.statement}
                </p>
                <p className="text-xs text-[#5a6070] dark:text-[#a8aebc]">
                  {item.contextNote}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
}
