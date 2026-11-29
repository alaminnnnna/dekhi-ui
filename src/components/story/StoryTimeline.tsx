import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { StoryTimelineEvent } from '../../types/story';

interface StoryTimelineProps {
  events: StoryTimelineEvent[];
}

export function StoryTimeline({ events }: StoryTimelineProps) {
  const [expandedId, setExpandedId] = useState<string | null>(
    events[events.length - 1]?.id ?? null
  );

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <motion.section
      id="story-timeline"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      aria-label="ঘটনার কালানুক্রমিক টাইমলাইন"
      className="space-y-6 scroll-mt-32"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3 border-b border-black/[0.08] dark:border-white/[0.08]">
        <div>
          <h2 className="font-editorial text-2xl sm:text-[26px] font-bold text-[#0e111b] dark:text-[#f3f2ee]">
            ঘটনার বিবর্তন ও কালানুক্রম
          </h2>
          <p className="text-xs sm:text-[13px] text-[#5a6070] dark:text-[#a8aebc] mt-1">
            প্রাথমিক সূত্রপাত থেকে সর্বশেষ হালনাগাদ — বিস্তারিত দেখতে যেকোনো ধাপে ট্যাপ করুন
          </p>
        </div>
        <span className="text-xs text-[#767d8d] tabular-nums">
          {events.length}টি কালানুক্রমিক ধাপ
        </span>
      </div>

      <div className="rounded-3xl bg-white dark:bg-[#13161f] dekhi-card-shadow p-5 sm:p-8">
        <ol className="relative space-y-6 sm:space-y-8">
          {/* Vertical Progression Rail */}
          <div
            className="absolute left-[11px] sm:left-[155px] top-3 bottom-3 w-[1.5px] bg-black/[0.12] dark:bg-white/[0.14]"
            aria-hidden="true"
          />

          {events.map((event, idx) => {
            const isExpanded = expandedId === event.id;
            const isLatest = idx === events.length - 1;

            return (
              <motion.li
                key={event.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-20px' }}
                transition={{
                  duration: 0.28,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-8 pl-8 sm:pl-0"
              >
                {/* Desktop Left Date Column */}
                <div className="sm:w-[132px] shrink-0 sm:text-right pt-0.5">
                  <p className="text-xs font-semibold text-[#0e111b] dark:text-[#f3f2ee] tabular-nums">
                    {event.dateLabel}
                  </p>
                  <p className="text-[11px] text-[#767d8d] tabular-nums">
                    {event.timeLabel}
                  </p>
                </div>

                {/* Timeline Node */}
                <span
                  aria-hidden="true"
                  className={`absolute left-[4px] sm:left-[148px] top-1.5 w-[15px] h-[15px] rounded-full border-2 transition-colors ${
                    isLatest
                      ? 'bg-[#ffdd00] dark:bg-[#f0c43e] border-[#0e111b] dark:border-[#0b0d12] shadow-[0_0_0_4px_rgba(255,221,0,0.28)] dark:shadow-[0_0_0_4px_rgba(240,196,62,0.25)]'
                      : isExpanded
                        ? 'bg-[#0e111b] dark:bg-[#f3f2ee] border-[#0e111b] dark:border-[#f3f2ee]'
                        : 'bg-white dark:bg-[#13161f] border-black/45 dark:border-white/40'
                  }`}
                />

                {/* Expandable Event Content */}
                <div className="flex-1 min-w-0 pb-2 border-b border-black/[0.06] dark:border-white/[0.07] last:border-b-0">
                  <button
                    type="button"
                    onClick={() => toggleExpand(event.id)}
                    aria-expanded={isExpanded}
                    className="group w-full text-left flex items-start justify-between gap-4 cursor-pointer py-0.5"
                  >
                    <div className="space-y-1.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#5a6070] dark:text-[#a8aebc]">
                        <span
                          className={`font-semibold ${
                            isLatest
                              ? 'text-[#0e111b] dark:text-[#f0c43e]'
                              : 'text-[#5a6070] dark:text-[#a8aebc]'
                          }`}
                        >
                          {event.stage}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{event.source}</span>
                      </div>
                      <h3 className="font-editorial text-[17px] sm:text-[18px] font-bold text-[#0e111b] dark:text-[#f3f2ee] leading-snug group-hover:underline underline-offset-4">
                        {event.title}
                      </h3>
                      <p className="text-[14px] text-[#5a6070] dark:text-[#a8aebc] leading-relaxed">
                        {event.summary}
                      </p>
                    </div>

                    <motion.span
                      animate={{ rotate: isExpanded ? 180 : 0 }}
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      className="w-9 h-9 rounded-full flex items-center justify-center text-[#5a6070] dark:text-[#a8aebc] group-hover:text-[#0e111b] dark:group-hover:text-[#f3f2ee] group-hover:bg-[#f3f1eb] dark:group-hover:bg-[#1b1f2b] shrink-0"
                    >
                      <ChevronDown className="w-4 h-4" />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="mt-3 pt-3 border-t border-black/[0.06] dark:border-white/[0.07] space-y-2 text-[13.5px] leading-[1.7] text-[#0e111b] dark:text-[#e6e4dc]">
                          <p>{event.details}</p>
                          <p className="text-xs text-[#767d8d]">
                            উৎস প্রতিবেদন: “{event.sourceHeadline}” ({event.source})
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </motion.section>
  );
}
