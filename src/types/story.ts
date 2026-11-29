import { Category, SourceName } from './news';

export type TimelineStage = 'প্রাথমিক সূত্রপাত' | 'মূল অগ্রগতি' | 'হালনাগাদ';

export type PerspectiveType =
  | 'সরকারি ও প্রাতিষ্ঠানিক'
  | 'বিরোধী ও বিকল্প মত'
  | 'বিশেষজ্ঞ বিশ্লেষণ'
  | 'নাগরিক প্রতিক্রিয়া';

export type InfoDeltaStatus =
  | 'newly_reported'
  | 'updated'
  | 'previously_reported'
  | 'unverified';

export type RelatedRelationship =
  | 'ফলো-আপ'
  | 'প্রতিক্রিয়া'
  | 'প্রেক্ষাপট'
  | 'ফলাফল'
  | 'সংশ্লিষ্ট উন্নয়ন';

export interface StorySourceReport {
  id: string;
  source: SourceName;
  articleTitle: string;
  publishedAt: string;
  publishedDate: string;
  articleCount: number;
  coverageShare: number;
  originalUrl: string;
  linkedArticleId?: string;
  keyContribution: string;
}

export interface StoryTimelineEvent {
  id: string;
  timeLabel: string;
  dateLabel: string;
  title: string;
  summary: string;
  details: string;
  source: SourceName;
  sourceHeadline: string;
  stage: TimelineStage;
}

export interface StoryPerspectiveItem {
  id: string;
  type: PerspectiveType;
  speaker: string;
  role: string;
  source: SourceName;
  reportedClaim: string;
  dekhiContext: string;
  publishedAt: string;
}

export interface CommonFact {
  id: string;
  statement: string;
  agreeingSources: SourceName[];
  verificationNote: string;
}

export interface NewInformationItem {
  id: string;
  status: InfoDeltaStatus;
  statement: string;
  source: SourceName;
  publishedAt: string;
  contextNote: string;
}

export interface ConflictingClaim {
  id: string;
  topic: string;
  differenceSummary: string;
  claimA: {
    statement: string;
    source: SourceName;
    publishedAt: string;
  };
  claimB: {
    statement: string;
    source: SourceName;
    publishedAt: string;
  };
}

export interface RelatedStoryLink {
  id: string;
  targetStoryId?: string;
  targetArticleId?: string;
  title: string;
  relationship: RelatedRelationship;
  summary: string;
  publishedAt: string;
}

export interface StoryOverviewBlock {
  whatHappened: {
    text: string;
    supportingSources: SourceName[];
  };
  whatIsKnown: {
    text: string;
    supportingSources: SourceName[];
  };
  whatChangedRecently: {
    text: string;
    supportingSources: SourceName[];
  };
  whyItMatters: {
    text: string;
    supportingSources: SourceName[];
  };
}

export interface StoryIntelligence {
  id: string;
  primaryArticleId: string;
  title: string;
  contextualDescription: string;
  category: Category;
  firstReportedDate: string;
  latestUpdate: string;
  sourceCount: number;
  articleCount: number;
  imageUrl?: string;
  imageCaption?: string;
  isDemoContent: boolean;
  overview: StoryOverviewBlock;
  sources: StorySourceReport[];
  timeline: StoryTimelineEvent[];
  perspectives: StoryPerspectiveItem[];
  commonFacts: CommonFact[];
  newInformation: NewInformationItem[];
  conflictingClaims: ConflictingClaim[];
  relatedStories: RelatedStoryLink[];
}
