import { motion } from 'motion/react';
import { ArrowUpRight, BookOpen, Flame, Layers, MessageSquare } from 'lucide-react';
import { Article } from '../types/news';
import { StoryIntelligence } from '../types/story';
import {
  EDITORIAL_COLLECTIONS,
  POPULAR_DISCUSSIONS,
  SUGGESTED_TOPICS,
} from '../data/articles';
import { CompactNewsItem } from '../components/CompactNewsItem';
import { TrendingSection } from '../components/TrendingSection';

interface DiscoverPageProps {
  articles: Article[];
  stories: StoryIntelligence[];
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onOpenArticle: (article: Article) => void;
  onOpenStory: (storyId: string) => void;
  onSearchTopic: (topic: string) => void;
}

export function DiscoverPage({
  articles,
  stories,
  savedIds,
  onToggleSave,
  onOpenArticle,
  onOpenStory,
  onSearchTopic,
}: DiscoverPageProps) {
  const mostRead = articles
    .filter((a) => a.isTrending || a.isPopular)
    .slice(0, 6);

  const recentlyUpdated = articles.slice(0, 6);

  return (
    <div className="space-y-12">
      {/* Page Header */}
      <header className="space-y-2.5 pt-2 max-w-2xl">
        <p className="text-xs font-semibold text-[#5a6070] dark:text-[#a8aebc]">
          আবিষ্কার করুন · সম্পাদকীয় কিউরেশন
        </p>
        <h1 className="font-editorial text-[30px] sm:text-[38px] font-bold leading-[1.2] text-[#0e111b] dark:text-[#f3f2ee]">
          আলোচিত বিষয়, সংকলন ও স্টোরি ইন্টেলিজেন্স
        </h1>
        <p className="text-[15px] text-[#5a6070] dark:text-[#a8aebc] leading-relaxed">
          সমসাময়িক বাংলাদেশ ও বিশ্ব পরিস্থিতির গভীর প্রেক্ষাপট বুঝতে নির্বাচিত সংকলন, বহু-সূত্রীয় অনুসন্ধান ও পাঠক আলোচনা।
        </p>
      </header>

      {/* Trending Topics Explorer */}
      <section aria-label="ট্রেন্ডিং বিষয়সমূহ" className="space-y-4">
        <div className="flex items-center gap-2">
          <Flame
            className="w-4 h-4 text-[#0e111b] dark:text-[#f0c43e]"
            aria-hidden="true"
          />
          <h2 className="font-editorial text-xl font-bold text-[#0e111b] dark:text-[#f3f2ee]">
            আলোচিত বিষয়সমূহ
          </h2>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {SUGGESTED_TOPICS.map((topic) => (
            <motion.button
              key={topic}
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={() => onSearchTopic(topic)}
              className="inline-flex items-center gap-2 min-h-[42px] px-5 py-2 rounded-full bg-white dark:bg-[#13161f] dekhi-card-shadow text-[13px] font-medium text-[#0e111b] dark:text-[#f3f2ee] hover:bg-[#ffdd00] dark:hover:bg-[#f0c43e] dark:hover:text-[#0b0d12] transition-colors cursor-pointer"
            >
              <span>{topic}</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
            </motion.button>
          ))}
        </div>
      </section>

      {/* Story Intelligence Investigations */}
      <section aria-label="স্টোরি ইন্টেলিজেন্স" className="space-y-5">
        <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-black/[0.08] dark:border-white/[0.08]">
          <div className="flex items-center gap-2">
            <Layers
              className="w-4 h-4 text-[#0e111b] dark:text-[#f0c43e]"
              aria-hidden="true"
            />
            <h2 className="font-editorial text-2xl font-bold text-[#0e111b] dark:text-[#f3f2ee]">
              স্টোরি ইন্টেলিজেন্স অনুসন্ধান
            </h2>
          </div>
          <span className="text-xs text-[#767d8d]">
            পূর্ণাঙ্গ টাইমলাইন ও সূত্র তুলনা
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {stories.map((story) => (
            <button
              key={story.id}
              type="button"
              onClick={() => onOpenStory(story.id)}
              className="group text-left rounded-3xl bg-white dark:bg-[#13161f] dekhi-card-shadow p-6 flex flex-col justify-between gap-4 hover:shadow-[0_12px_32px_-16px_rgba(0,0,0,0.16)] dark:hover:shadow-[0_12px_32px_-16px_rgba(0,0,0,0.55)] transition-shadow cursor-pointer"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 text-xs text-[#5a6070] dark:text-[#a8aebc]">
                  <span className="font-semibold text-[#0e111b] dark:text-[#f0c43e]">
                    {story.category}
                  </span>
                  <span className="tabular-nums text-[#767d8d]">
                    {story.sourceCount}টি পত্রিকা · {story.articleCount}টি নিবন্ধ
                  </span>
                </div>
                <h3 className="font-editorial text-xl font-bold text-[#0e111b] dark:text-[#f3f2ee] group-hover:underline underline-offset-4 leading-snug">
                  {story.title}
                </h3>
                <p className="text-[13.5px] text-[#5a6070] dark:text-[#a8aebc] leading-relaxed">
                  {story.contextualDescription}
                </p>
              </div>
              <div className="pt-3 border-t border-black/[0.06] dark:border-white/[0.07] flex items-center justify-between text-xs font-medium text-[#0e111b] dark:text-[#f3f2ee]">
                <span>হালনাগাদ: {story.latestUpdate}</span>
                <ArrowUpRight className="w-4 h-4 text-[#767d8d] group-hover:text-[#0e111b] dark:group-hover:text-[#f0c43e]" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Editorial Collections */}
      <section aria-label="সম্পাদকীয় সংকলন" className="space-y-5">
        <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-black/[0.08] dark:border-white/[0.08]">
          <div className="flex items-center gap-2">
            <BookOpen
              className="w-4 h-4 text-[#0e111b] dark:text-[#f0c43e]"
              aria-hidden="true"
            />
            <h2 className="font-editorial text-2xl font-bold text-[#0e111b] dark:text-[#f3f2ee]">
              বিশেষ সম্পাদকীয় সংকলন
            </h2>
          </div>
          <span className="text-xs text-[#767d8d]">
            বিষয়ভিত্তিক পাঠ
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {EDITORIAL_COLLECTIONS.map((collection, idx) => {
            const linkedArticles = collection.articleIds
              .map((id) => articles.find((a) => a.id === id))
              .filter((a): a is Article => Boolean(a));

            return (
              <motion.div
                key={collection.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, delay: idx * 0.06 }}
                className="rounded-3xl bg-white dark:bg-[#13161f] dekhi-card-shadow p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-2.5">
                  <span className="text-xs font-semibold text-[#767d8d]">
                    {collection.editionLabel}
                  </span>
                  <h3 className="font-editorial text-xl font-bold text-[#0e111b] dark:text-[#f3f2ee] leading-snug">
                    {collection.title}
                  </h3>
                  <p className="text-[13px] text-[#5a6070] dark:text-[#a8aebc] leading-relaxed">
                    {collection.subtitle}
                  </p>
                </div>

                <div className="pt-4 border-t border-black/[0.08] dark:border-white/[0.08] space-y-2.5">
                  {linkedArticles.map((art) => (
                    <button
                      key={art.id}
                      type="button"
                      onClick={() => onOpenArticle(art)}
                      className="group w-full text-left flex items-start justify-between gap-2 py-1 cursor-pointer"
                    >
                      <span className="text-[13px] font-medium text-[#0e111b] dark:text-[#e6e4dc] group-hover:underline underline-offset-4 line-clamp-2">
                        {art.title}
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#767d8d] group-hover:text-[#0e111b] dark:group-hover:text-[#f0c43e] shrink-0 mt-1" />
                    </button>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Most Read & Popular Discussions */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7">
          <TrendingSection
            articles={mostRead}
            onOpenArticle={onOpenArticle}
            title="সর্বাধিক পঠিত প্রতিবেদন"
          />
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-black/[0.08] dark:border-white/[0.08]">
            <MessageSquare
              className="w-4 h-4 text-[#0e111b] dark:text-[#f0c43e]"
              aria-hidden="true"
            />
            <h2 className="font-editorial text-xl font-bold text-[#0e111b] dark:text-[#f3f2ee]">
              জনপ্রিয় আলোচনা
            </h2>
          </div>

          <div className="space-y-4">
            {POPULAR_DISCUSSIONS.map((disc) => {
              const targetArticle = articles.find((a) => a.id === disc.articleId);
              if (!targetArticle) return null;

              return (
                <button
                  key={disc.id}
                  type="button"
                  onClick={() => onOpenArticle(targetArticle)}
                  className="group w-full text-left rounded-3xl bg-white dark:bg-[#13161f] dekhi-card-shadow p-5 space-y-2.5 hover:bg-[#f6f5f0] dark:hover:bg-[#181c28] transition-colors cursor-pointer block"
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-[#767d8d]">
                    <span className="font-semibold text-[#0e111b] dark:text-[#f0c43e]">
                      {disc.topic}
                    </span>
                    <span>{disc.lastActive}</span>
                  </div>
                  <p className="font-editorial text-[16px] font-semibold text-[#0e111b] dark:text-[#f3f2ee] leading-snug group-hover:underline underline-offset-4">
                    {disc.prompt}
                  </p>
                  <p className="text-xs text-[#5a6070] dark:text-[#a8aebc]">
                    {disc.participantCount} · মূল প্রতিবেদন পড়ুন
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Recently Updated */}
      <section aria-label="সম্প্রতি হালনাগাদ" className="space-y-5">
        <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-black/[0.08] dark:border-white/[0.08]">
          <h2 className="font-editorial text-2xl font-bold text-[#0e111b] dark:text-[#f3f2ee]">
            সম্প্রতি হালনাগাদ হওয়া সংবাদ
          </h2>
          <span className="text-xs text-[#767d8d]">
            সময়ানুক্রমিক তালিকা
          </span>
        </div>

        <div className="rounded-3xl bg-white dark:bg-[#13161f] dekhi-card-shadow px-5 sm:px-7 py-2">
          {recentlyUpdated.map((article) => (
            <CompactNewsItem
              key={article.id}
              article={article}
              isSaved={savedIds.includes(article.id)}
              onToggleSave={onToggleSave}
              onOpenArticle={onOpenArticle}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
