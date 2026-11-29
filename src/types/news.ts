export type NavTab = 'home' | 'discover' | 'categories' | 'saved';

export type Category =
  | 'বাংলাদেশ'
  | 'রাজনীতি'
  | 'আন্তর্জাতিক'
  | 'অর্থনীতি'
  | 'প্রযুক্তি'
  | 'শিক্ষা'
  | 'খেলাধুলা'
  | 'বিনোদন'
  | 'বিজ্ঞান'
  | 'মতামত';

export type SourceName =
  | 'প্রথম আলো'
  | 'যুগান্তর'
  | 'কালের কণ্ঠ'
  | 'ইত্তেফাক'
  | 'বাংলাদেশ প্রতিদিন'
  | 'দ্য ডেইলি স্টার';

export type ReadingFontSize = 'sm' | 'md' | 'lg';

export type ThemePreference = 'light' | 'dark' | 'system';

export interface Article {
  id: string;
  title: string;
  summary: string;
  category: Category;
  source: SourceName;
  sourceUrl: string;
  author: string;
  authorRole: string;
  publishedAt: string;
  publishedDate: string;
  readTime: string;
  imageUrl?: string;
  imageCaption?: string;
  isFeatured?: boolean;
  isBreaking?: boolean;
  isTrending?: boolean;
  isPopular?: boolean;
  trendingRank?: number;
  readCountLabel: string;
  tags: string[];
  pullQuote?: string;
  content: string[];
}

export interface CategoryMeta {
  name: Category;
  englishName: string;
  description: string;
  accentLabel: string;
}

export interface EditorialCollection {
  id: string;
  title: string;
  subtitle: string;
  articleIds: string[];
  editionLabel: string;
}

export interface PopularDiscussion {
  id: string;
  articleId: string;
  topic: string;
  prompt: string;
  participantCount: string;
  lastActive: string;
}
