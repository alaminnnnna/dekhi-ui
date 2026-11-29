import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { SourceName } from '../types/news';
import { RelatedStoryLink, StoryIntelligence } from '../types/story';
import { ReadingProgress } from '../components/ReadingProgress';
import { StorySkeleton } from '../components/StorySkeleton';
import { StoryHeader, StorySectionNavItem } from '../components/story/StoryHeader';
import { StoryOverview } from '../components/story/StoryOverview';
import { StorySourceCoverage } from '../components/story/StorySourceCoverage';
import { StoryTimeline } from '../components/story/StoryTimeline';
import { StoryPerspectives } from '../components/story/StoryPerspectives';
import { StoryCommonAndNewInfo } from '../components/story/StoryCommonAndNewInfo';
import { StoryConflicts } from '../components/story/StoryConflicts';
import { StoryRelatedGraph } from '../components/story/StoryRelatedGraph';

interface StoryIntelligencePageProps {
  story: StoryIntelligence;
  onBack: () => void;
  onOpenArticleById: (articleId: string) => void;
  onOpenStoryById: (storyId: string) => void;
  onRefreshComplete?: () => void;
}

const STORY_SECTIONS: StorySectionNavItem[] = [
  { id: 'story-overview', label: 'সারসংক্ষেপ' },
  { id: 'story-sources', label: 'সূত্র ও কাভারেজ' },
  { id: 'story-timeline', label: 'টাইমলাইন' },
  { id: 'story-perspectives', label: 'দৃষ্টিভঙ্গি' },
  { id: 'story-facts', label: 'সমন্বিত তথ্য' },
  { id: 'story-conflicts', label: 'ভিন্নমত' },
  { id: 'story-related', label: 'সম্পর্কিত ঘটনা' },
];

export function StoryIntelligencePage({
  story,
  onBack,
  onOpenArticleById,
  onOpenStoryById,
  onRefreshComplete,
}: StoryIntelligencePageProps) {
  const [activeSectionId, setActiveSectionId] = useState<string>('story-overview');
  const [highlightedSource, setHighlightedSource] = useState<SourceName | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setHighlightedSource(null);
    setActiveSectionId('story-overview');
  }, [story.id]);

  useEffect(() => {
    if (isRefreshing) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveSectionId(visible[0].target.id);
        }
      },
      { rootMargin: '-120px 0px -55% 0px', threshold: 0.05 }
    );

    STORY_SECTIONS.forEach((sec) => {
      const el = document.getElementById(sec.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [story.id, isRefreshing]);

  const handleJumpToSection = (sectionId: string) => {
    setActiveSectionId(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleHighlightSource = (source: SourceName) => {
    setHighlightedSource(source);
    handleJumpToSection('story-sources');
  };

  const handleRefreshSkeleton = () => {
    setIsRefreshing(true);
    window.setTimeout(() => {
      setIsRefreshing(false);
      onRefreshComplete?.();
    }, 340);
  };

  const handleOpenRelated = (link: RelatedStoryLink) => {
    if (link.targetStoryId) {
      onOpenStoryById(link.targetStoryId);
      return;
    }
    if (link.targetArticleId) {
      onOpenArticleById(link.targetArticleId);
    }
  };

  if (isRefreshing) {
    return <StorySkeleton />;
  }

  return (
    <motion.div
      key={story.id}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-12 sm:space-y-14 pt-2"
    >
      <ReadingProgress />

      <StoryHeader
        story={story}
        onBack={onBack}
        onRefreshSkeleton={handleRefreshSkeleton}
        sections={STORY_SECTIONS}
        activeSectionId={activeSectionId}
        onJumpToSection={handleJumpToSection}
      />

      <StoryOverview
        overview={story.overview}
        onHighlightSource={handleHighlightSource}
      />

      <StorySourceCoverage
        sources={story.sources}
        highlightedSource={highlightedSource}
        onSelectSource={setHighlightedSource}
        onOpenLinkedArticle={onOpenArticleById}
      />

      <StoryTimeline events={story.timeline} />

      <StoryPerspectives perspectives={story.perspectives} />

      <StoryCommonAndNewInfo
        commonFacts={story.commonFacts}
        newInformation={story.newInformation}
      />

      <StoryConflicts conflicts={story.conflictingClaims} />

      <StoryRelatedGraph
        currentStoryTitle={story.title}
        relatedStories={story.relatedStories}
        onOpenRelated={handleOpenRelated}
      />
    </motion.div>
  );
}
