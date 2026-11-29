import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Clock, Search, Trash2, X } from 'lucide-react';
import { Article } from '../types/news';
import { SUGGESTED_TOPICS } from '../data/articles';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  articles: Article[];
  recentSearches: string[];
  onAddRecentSearch: (query: string) => void;
  onRemoveRecentSearch: (query: string) => void;
  onClearRecentSearches: () => void;
  onOpenArticle: (article: Article) => void;
  initialQuery?: string;
}

export function SearchOverlay({
  isOpen,
  onClose,
  articles,
  recentSearches,
  onAddRecentSearch,
  onRemoveRecentSearch,
  onClearRecentSearches,
  onOpenArticle,
  initialQuery = '',
}: SearchOverlayProps) {
  const [query, setQuery] = useState(initialQuery);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setQuery(initialQuery);
      const timer = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 80);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen, initialQuery]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const trimmedQuery = query.trim().toLowerCase();

  const filteredArticles = useMemo(() => {
    if (!trimmedQuery) return [];
    return articles.filter((article) => {
      const searchable = [
        article.title,
        article.summary,
        article.category,
        article.source,
        article.author,
        ...article.tags,
        ...article.content,
      ]
        .join(' ')
        .toLowerCase();
      return searchable.includes(trimmedQuery);
    });
  }, [articles, trimmedQuery]);

  const handleSelectArticle = (article: Article) => {
    if (query.trim()) {
      onAddRecentSearch(query.trim());
    }
    onClose();
    onOpenArticle(article);
  };

  const handleTopicClick = (topic: string) => {
    setQuery(topic);
    onAddRecentSearch(topic);
    inputRef.current?.focus();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="সংবাদ অনুসন্ধান"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-black/50 dark:bg-black/70 backdrop-blur-md flex items-start justify-center p-3 sm:p-6 pt-6 sm:pt-14 overflow-y-auto"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-2xl rounded-[28px] sm:rounded-[32px] bg-[#faf9f5] dark:bg-[#0f121a] dekhi-float-shadow overflow-hidden"
          >
            {/* Search Input Header */}
            <div className="p-4 sm:p-5 bg-white dark:bg-[#13161f] border-b border-black/[0.08] dark:border-white/[0.08] flex items-center gap-3">
              <Search
                className="w-5 h-5 text-[#5a6070] dark:text-[#a8aebc] shrink-0"
                aria-hidden="true"
              />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && query.trim()) {
                    onAddRecentSearch(query.trim());
                  }
                }}
                placeholder="সংবাদ, বিষয়, পত্রিকা বা লেখক খুঁজুন..."
                aria-label="সংবাদ খুঁজুন"
                className="flex-1 bg-transparent text-[15px] sm:text-base text-[#0e111b] dark:text-[#f3f2ee] placeholder:text-[#8b91a0] dark:placeholder:text-[#767d8d] focus:outline-none min-h-[40px]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    inputRef.current?.focus();
                  }}
                  aria-label="অনুসন্ধান মুছুন"
                  className="w-9 h-9 rounded-full flex items-center justify-center text-[#5a6070] dark:text-[#a8aebc] hover:text-[#0e111b] dark:hover:text-white hover:bg-[#f3f1eb] dark:hover:bg-[#1b1f2b] transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                className="px-3.5 min-h-[38px] rounded-full bg-[#f3f1eb] dark:bg-[#1b1f2b] text-xs font-medium text-[#0e111b] dark:text-[#f3f2ee] hover:bg-[#e7e4dc] dark:hover:bg-[#252a3a] transition-colors shrink-0 cursor-pointer"
              >
                বন্ধ করুন
              </button>
            </div>

            {/* Search Body */}
            <div className="p-5 sm:p-6 max-h-[70vh] overflow-y-auto space-y-6">
              {!trimmedQuery ? (
                <>
                  {/* Recent Searches */}
                  {recentSearches.length > 0 && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-xs font-semibold text-[#5a6070] dark:text-[#a8aebc] flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>সাম্প্রতিক অনুসন্ধান</span>
                        </h3>
                        <button
                          type="button"
                          onClick={onClearRecentSearches}
                          className="inline-flex items-center gap-1 text-xs text-[#8b91a0] dark:text-[#767d8d] hover:text-[#0e111b] dark:hover:text-white transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>সব মুছুন</span>
                        </button>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {recentSearches.map((item) => (
                          <div
                            key={item}
                            className="inline-flex items-center rounded-full bg-white dark:bg-[#13161f] dekhi-hairline overflow-hidden"
                          >
                            <button
                              type="button"
                              onClick={() => handleTopicClick(item)}
                              className="pl-3.5 pr-2 py-2 text-[13px] font-medium text-[#0e111b] dark:text-[#f3f2ee] hover:bg-[#f3f1eb] dark:hover:bg-[#1b1f2b] transition-colors cursor-pointer"
                            >
                              {item}
                            </button>
                            <button
                              type="button"
                              onClick={() => onRemoveRecentSearch(item)}
                              aria-label={`${item} মুছুন`}
                              className="pr-2.5 pl-1 py-2 text-[#8b91a0] dark:text-[#767d8d] hover:text-[#0e111b] dark:hover:text-white transition-colors cursor-pointer"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Suggested Topics */}
                  <div className="space-y-3">
                    <h3 className="text-xs font-semibold text-[#5a6070] dark:text-[#a8aebc]">
                      প্রস্তাবিত বিষয়সমূহ
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {SUGGESTED_TOPICS.map((topic) => (
                        <button
                          key={topic}
                          type="button"
                          onClick={() => handleTopicClick(topic)}
                          className="min-h-[38px] px-4 py-1.5 rounded-full bg-white dark:bg-[#13161f] dekhi-hairline text-[13px] font-medium text-[#0e111b] dark:text-[#f3f2ee] hover:bg-[#0e111b] dark:hover:bg-[#f0c43e] hover:text-white dark:hover:text-[#0b0d12] transition-colors cursor-pointer"
                        >
                          {topic}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              ) : filteredArticles.length > 0 ? (
                <div className="space-y-2">
                  <p className="text-xs text-[#5a6070] dark:text-[#a8aebc] pb-2">
                    মোট <span className="font-semibold text-[#0e111b] dark:text-[#f3f2ee] tabular-nums">{filteredArticles.length}</span>টি সংবাদ পাওয়া গেছে
                  </p>
                  <div className="divide-y divide-black/[0.08] dark:divide-white/[0.08] bg-white dark:bg-[#13161f] rounded-2xl dekhi-card-shadow px-4">
                    {filteredArticles.map((article) => (
                      <button
                        key={article.id}
                        type="button"
                        onClick={() => handleSelectArticle(article)}
                        className="group w-full py-4 text-left flex items-start justify-between gap-4 cursor-pointer"
                      >
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#5a6070] dark:text-[#a8aebc]">
                            <span className="font-medium text-[#0e111b] dark:text-[#f0c43e]">
                              {article.category}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{article.source}</span>
                            <span aria-hidden="true">·</span>
                            <span>{article.publishedAt}</span>
                          </div>
                          <h4 className="font-editorial text-[16px] font-bold text-[#0e111b] dark:text-[#f3f2ee] group-hover:underline underline-offset-4">
                            {article.title}
                          </h4>
                          <p className="text-[13px] text-[#5a6070] dark:text-[#a8aebc] line-clamp-1">
                            {article.summary}
                          </p>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-[#8b91a0] dark:text-[#767d8d] group-hover:text-[#0e111b] dark:group-hover:text-white shrink-0 mt-1" />
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="py-12 text-center space-y-3">
                  <p className="font-editorial text-lg font-bold text-[#0e111b] dark:text-[#f3f2ee]">
                    “{query}” সম্পর্কিত কোনো সংবাদ পাওয়া যায়নি
                  </p>
                  <p className="text-sm text-[#5a6070] dark:text-[#a8aebc] max-w-md mx-auto">
                    ভিন্ন কোনো শব্দ, বিভাগ যেমন অর্থনীতি, প্রযুক্তি বা পত্রিকার নাম লিখে পুনরায় চেষ্টা করুন।
                  </p>
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="mt-2 inline-flex items-center justify-center min-h-[40px] px-5 py-2 rounded-full bg-[#0e111b] dark:bg-[#f0c43e] text-white dark:text-[#0b0d12] text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    অনুসন্ধান রিসেট করুন
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
