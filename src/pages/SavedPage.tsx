import { Article } from '../types/news';
import { SavedArticleList } from '../components/SavedArticleList';

interface SavedPageProps {
  savedArticles: Article[];
  onRemoveBookmark: (id: string) => void;
  onClearAll: () => void;
  onOpenArticle: (article: Article) => void;
  onBrowseHome: () => void;
}

export function SavedPage({
  savedArticles,
  onRemoveBookmark,
  onClearAll,
  onOpenArticle,
  onBrowseHome,
}: SavedPageProps) {
  return (
    <div className="space-y-8">
      <header className="space-y-2.5 pt-2 max-w-2xl">
        <p className="text-xs font-semibold text-[#5a6070] dark:text-[#a8aebc]">
          ব্যক্তিগত পাঠতালিকা
        </p>
        <h1 className="font-editorial text-[30px] sm:text-[38px] font-bold leading-[1.2] text-[#0e111b] dark:text-[#f3f2ee]">
          সংরক্ষিত সংবাদ
        </h1>
        <p className="text-[15px] text-[#5a6070] dark:text-[#a8aebc]">
          আপনার বুকমার্ক করা প্রতিবেদনগুলো এখানে সংরক্ষিত থাকে — অফলাইন ব্রাউজার সেশনেও অক্ষত থাকবে।
        </p>
      </header>

      <SavedArticleList
        savedArticles={savedArticles}
        onRemoveBookmark={onRemoveBookmark}
        onClearAll={onClearAll}
        onOpenArticle={onOpenArticle}
        onBrowseHome={onBrowseHome}
      />
    </div>
  );
}
