import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Bookmark, Check, Share2, Type } from 'lucide-react';
import { Article, ReadingFontSize } from '../types/news';

interface ArticleActionsProps {
  article: Article;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  fontSize: ReadingFontSize;
  onChangeFontSize: (size: ReadingFontSize) => void;
  onShareFeedback?: () => void;
  variant?: 'inline' | 'panel';
}

const FONT_OPTIONS: { id: ReadingFontSize; label: string }[] = [
  { id: 'sm', label: 'ছোট' },
  { id: 'md', label: 'মাঝারি' },
  { id: 'lg', label: 'বড়' },
];

export function ArticleActions({
  article,
  isSaved,
  onToggleSave,
  fontSize,
  onChangeFontSize,
  onShareFeedback,
  variant = 'inline',
}: ArticleActionsProps) {
  const [feedback, setFeedback] = useState<string | null>(null);

  const showToast = (message: string) => {
    setFeedback(message);
    window.setTimeout(() => {
      setFeedback((prev) => (prev === message ? null : prev));
    }, 2400);
  };

  const handleShare = async () => {
    const shareUrl = window.location.href;
    const shareData = {
      title: article.title,
      text: `${article.title} — ${article.source} (dekhi)`,
      url: shareUrl,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        onShareFeedback?.();
        showToast('শেয়ার সম্পন্ন হয়েছে');
        return;
      } catch (err) {
        if ((err as Error).name === 'AbortError') return;
      }
    }

    try {
      await navigator.clipboard.writeText(`${article.title}\n${shareUrl}`);
      onShareFeedback?.();
      showToast('সংবাদের লিংক কপি করা হয়েছে');
    } catch {
      showToast('শেয়ার প্রস্তুত আছে');
    }
  };

  if (variant === 'panel') {
    return (
      <div className="space-y-4">
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#5a6070] dark:text-[#a8aebc]">
            <Type className="w-3.5 h-3.5" aria-hidden="true" />
            <span>পড়ার অক্ষরের আকার</span>
          </div>
          <div
            className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-[#f3f1eb] dark:bg-[#1b1f2b]"
            role="group"
            aria-label="অক্ষরের আকার পরিবর্তন"
          >
            {FONT_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => onChangeFontSize(opt.id)}
                aria-pressed={fontSize === opt.id}
                className={`min-h-[36px] px-2 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  fontSize === opt.id
                    ? 'bg-[#0e111b] dark:bg-[#f0c43e] text-white dark:text-[#0b0d12]'
                    : 'text-[#5a6070] dark:text-[#a8aebc] hover:text-[#0e111b] dark:hover:text-[#f3f2ee]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={() => {
              onToggleSave(article.id);
              showToast(
                isSaved ? 'সংরক্ষিত তালিকা থেকে সরানো হয়েছে' : 'সংবাদটি সংরক্ষিত হয়েছে'
              );
            }}
            aria-pressed={isSaved}
            className={`inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              isSaved
                ? 'bg-[#ffdd00] dark:bg-[#f0c43e] text-[#0b0d12]'
                : 'bg-[#f3f1eb] dark:bg-[#1b1f2b] text-[#0e111b] dark:text-[#f3f2ee] hover:bg-[#e8e4da] dark:hover:bg-[#252a3a]'
            }`}
          >
            <Bookmark
              className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`}
              aria-hidden="true"
            />
            <span>{isSaved ? 'সংরক্ষিত' : 'সংরক্ষণ'}</span>
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={handleShare}
            className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-xl bg-[#0e111b] dark:bg-[#f3f2ee] text-white dark:text-[#0b0d12] text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap"
          >
            <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>শেয়ার</span>
          </motion.button>
        </div>

        <AnimatePresence>
          {feedback && (
            <motion.div
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="flex justify-center"
            >
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0e111b] dark:bg-[#f0c43e] text-white dark:text-[#0b0d12] text-xs font-medium shadow-md">
                <Check
                  className="w-3.5 h-3.5 text-[#ffdd00] dark:text-[#0b0d12]"
                  aria-hidden="true"
                />
                <span>{feedback}</span>
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="rounded-full bg-white/90 dark:bg-[#13161f]/90 backdrop-blur-md dekhi-card-shadow px-3 py-2 sm:px-4 flex flex-wrap items-center justify-between gap-2">
        {/* Font Size Control */}
        <div
          className="flex items-center gap-1"
          role="group"
          aria-label="অক্ষরের আকার পরিবর্তন"
        >
          <span className="inline-flex items-center gap-1.5 text-xs text-[#5a6070] dark:text-[#a8aebc] pl-2 pr-1">
            <Type className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">অক্ষর</span>
          </span>
          {FONT_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => onChangeFontSize(opt.id)}
              aria-pressed={fontSize === opt.id}
              className={`min-h-[36px] px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                fontSize === opt.id
                  ? 'bg-[#0e111b] dark:bg-[#f0c43e] text-white dark:text-[#0b0d12]'
                  : 'text-[#5a6070] dark:text-[#a8aebc] hover:text-[#0e111b] dark:hover:text-[#f3f2ee] hover:bg-[#f3f1eb] dark:hover:bg-[#1b1f2b]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Save & Share */}
        <div className="flex items-center gap-2">
          <motion.button
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              onToggleSave(article.id);
              showToast(
                isSaved ? 'সংরক্ষিত তালিকা থেকে সরানো হয়েছে' : 'সংবাদটি সংরক্ষিত হয়েছে'
              );
            }}
            aria-pressed={isSaved}
            className={`inline-flex items-center gap-1.5 min-h-[40px] px-4 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              isSaved
                ? 'bg-[#ffdd00] dark:bg-[#f0c43e] text-[#0b0d12]'
                : 'bg-[#f3f1eb] dark:bg-[#1b1f2b] text-[#0e111b] dark:text-[#f3f2ee] hover:bg-[#e7e4dc] dark:hover:bg-[#252a3a]'
            }`}
          >
            <Bookmark
              className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`}
              aria-hidden="true"
            />
            <span>{isSaved ? 'সংরক্ষিত' : 'সংরক্ষণ'}</span>
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-1.5 rounded-full bg-[#0e111b] dark:bg-[#f3f2ee] text-white dark:text-[#0b0d12] text-xs font-medium hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap shrink-0"
          >
            <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>শেয়ার</span>
          </motion.button>
        </div>
      </div>

      {/* Inline Accessible Toast */}
      <AnimatePresence>
        {feedback && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="mt-3 flex justify-center"
          >
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#0e111b] dark:bg-[#f0c43e] text-white dark:text-[#0b0d12] text-xs font-medium shadow-md">
              <Check
                className="w-3.5 h-3.5 text-[#ffdd00] dark:text-[#0b0d12]"
                aria-hidden="true"
              />
              <span>{feedback}</span>
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
