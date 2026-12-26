import {
  BlogPost,
  BlogTrack,
  IngredientCodexEntry,
  JournalArticle,
  JournalCategory,
  QuickBeautyTip,
  SkinClimate,
  SkinConcern,
  TipGroup,
  TipRitualTiming,
} from '../types';

export interface ArticleFilterOptions {
  category: JournalCategory;
  concern: SkinConcern;
  climate: SkinClimate;
  searchQuery: string;
  showSavedOnly: boolean;
  savedIds: string[];
}

export interface BlogFilterOptions {
  track: BlogTrack;
  searchQuery: string;
  showSavedOnly: boolean;
  savedIds: string[];
}

export interface TipFilterOptions {
  group: TipGroup;
  ritualTiming: TipRitualTiming;
  searchQuery: string;
  showSavedOnly: boolean;
  savedIds: string[];
}

export function filterArticles(
  articles: JournalArticle[],
  options: ArticleFilterOptions
): JournalArticle[] {
  const q = options.searchQuery.trim().toLowerCase();
  return articles.filter((art) => {
    if (options.showSavedOnly && !options.savedIds.includes(art.id)) return false;
    if (options.category !== 'ALL' && art.category !== options.category) return false;
    if (
      options.concern !== 'ALL' &&
      (!art.skinConcerns || !art.skinConcerns.includes(options.concern))
    ) {
      return false;
    }
    if (
      options.climate !== 'ALL' &&
      (!art.climateFit ||
        (!art.climateFit.includes('ALL') && !art.climateFit.includes(options.climate)))
    ) {
      return false;
    }
    if (!q) return true;
    return (
      art.title.toLowerCase().includes(q) ||
      art.subtitle.toLowerCase().includes(q) ||
      art.excerpt.toLowerCase().includes(q) ||
      art.atelierRule.toLowerCase().includes(q) ||
      art.categoryLabel.toLowerCase().includes(q)
    );
  });
}

export function filterBlogPosts(
  posts: BlogPost[],
  options: BlogFilterOptions
): BlogPost[] {
  const q = options.searchQuery.trim().toLowerCase();
  return posts.filter((post) => {
    if (options.showSavedOnly && !options.savedIds.includes(post.id)) return false;
    if (options.track !== 'ALL' && post.track !== options.track) return false;
    if (!q) return true;
    const inMeta =
      post.title.toLowerCase().includes(q) ||
      post.excerpt.toLowerCase().includes(q) ||
      post.trackLabel.toLowerCase().includes(q) ||
      post.keyTakeaway.toLowerCase().includes(q) ||
      `level ${post.level}`.includes(q);
    if (inMeta) return true;
    return post.sections.some((sec) => sec.heading.toLowerCase().includes(q));
  });
}

export function filterBeautyTips(
  tips: QuickBeautyTip[],
  options: TipFilterOptions
): QuickBeautyTip[] {
  const q = options.searchQuery.trim().toLowerCase();
  return tips.filter((tip) => {
    if (options.showSavedOnly && !options.savedIds.includes(tip.id)) return false;
    if (options.group !== 'ALL' && tip.tipGroup !== options.group) return false;
    if (
      options.ritualTiming !== 'ALL' &&
      tip.ritualTiming !== 'BOTH' &&
      tip.ritualTiming !== options.ritualTiming
    ) {
      return false;
    }
    if (!q) return true;
    return (
      tip.title.toLowerCase().includes(q) ||
      tip.tagline.toLowerCase().includes(q) ||
      tip.tip.toLowerCase().includes(q) ||
      tip.whyItWorks.toLowerCase().includes(q) ||
      tip.avoidMistake.toLowerCase().includes(q) ||
      tip.technique.toLowerCase().includes(q)
    );
  });
}

export function filterCodexEntries(
  entries: IngredientCodexEntry[],
  affinity: string,
  searchQuery: string
): IngredientCodexEntry[] {
  const q = searchQuery.trim().toLowerCase();
  return entries.filter((item) => {
    if (affinity !== 'ALL' && item.skinAffinity !== affinity) return false;
    if (!q) return true;
    return (
      item.inciName.toLowerCase().includes(q) ||
      item.commonName.toLowerCase().includes(q) ||
      item.replacesSynthetic.toLowerCase().includes(q) ||
      item.clinicalBenefit.toLowerCase().includes(q) ||
      item.biomimeticRole.toLowerCase().includes(q)
    );
  });
}

export function getArticleNeighbors(
  articles: JournalArticle[],
  currentId: string | null
): {
  prev: JournalArticle | null;
  next: JournalArticle | null;
  index: number;
  total: number;
} {
  if (!currentId) {
    return { prev: null, next: null, index: -1, total: articles.length };
  }
  const index = articles.findIndex((a) => a.id === currentId);
  if (index === -1) {
    return { prev: null, next: null, index: -1, total: articles.length };
  }
  return {
    prev: index > 0 ? articles[index - 1] : null,
    next: index < articles.length - 1 ? articles[index + 1] : null,
    index,
    total: articles.length,
  };
}

export function getCategoryCounts(
  articles: JournalArticle[]
): Record<JournalCategory, number> {
  const counts: Record<JournalCategory, number> = {
    ALL: articles.length,
    'APPLICATION TIPS': 0,
    'BIOMIMETIC SCIENCE': 0,
    'LIVING RITUALS': 0,
    'SHADE & COLOR SCIENCE': 0,
    'SKIN PREP': 0,
  };
  for (const art of articles) {
    counts[art.category] = (counts[art.category] || 0) + 1;
  }
  return counts;
}

export function getTipGroupCounts(
  tips: QuickBeautyTip[]
): Record<TipGroup, number> {
  const counts: Record<TipGroup, number> = {
    ALL: tips.length,
    APPLICATION: 0,
    COLOR: 0,
    BARRIER: 0,
    UV: 0,
  };
  for (const tip of tips) {
    counts[tip.tipGroup] = (counts[tip.tipGroup] || 0) + 1;
  }
  return counts;
}

export function countSavedBySection(
  savedIds: string[],
  data: {
    articles: Pick<JournalArticle, 'id'>[];
    tips: Pick<QuickBeautyTip, 'id'>[];
    blogPosts: Pick<BlogPost, 'id'>[];
  }
): { articles: number; tips: number; blog: number; total: number } {
  const savedSet = new Set(savedIds);
  const articles = data.articles.filter((a) => savedSet.has(a.id)).length;
  const tips = data.tips.filter((t) => savedSet.has(t.id)).length;
  const blog = data.blogPosts.filter((p) => savedSet.has(p.id)).length;
  return {
    articles,
    tips,
    blog,
    total: articles + tips + blog,
  };
}
