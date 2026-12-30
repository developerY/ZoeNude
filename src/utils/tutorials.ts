import type { TutorialChapter, TutorialPillar } from '../data/skincareTutorialData';

export interface TutorialFilterOptions {
  pillar: TutorialPillar;
  searchQuery: string;
}

export function filterTutorialChapters(
  chapters: TutorialChapter[],
  options: TutorialFilterOptions
): TutorialChapter[] {
  const q = options.searchQuery.trim().toLowerCase();

  return chapters.filter((chapter) => {
    if (options.pillar !== 'ALL' && chapter.pillar !== options.pillar) {
      return false;
    }

    if (!q) {
      return true;
    }

    const haystack = [
      `page ${chapter.pageNumber}`,
      `part ${chapter.pageNumber}`,
      chapter.shortTitle,
      chapter.title,
      chapter.subtitle,
      chapter.pillarLabel,
      chapter.excerpt,
      chapter.keyTakeaway,
      ...chapter.introParagraphs,
      ...chapter.sections.flatMap((section) => [
        section.heading,
        ...(section.paragraphs ?? []),
        ...(section.subsections ?? []).flatMap((sub) => [
          sub.heading,
          ...(sub.paragraphs ?? []),
          ...(sub.bullets ?? []).flatMap((b) => [b.lead ?? '', b.text]),
          ...(sub.secondaryParagraphs ?? []),
          ...(sub.secondaryBullets ?? []).flatMap((b) => [b.lead ?? '', b.text]),
        ]),
        ...(section.bullets ?? []).flatMap((b) => [b.lead ?? '', b.text]),
        ...(section.ordered ?? []).flatMap((o) => [o.lead ?? '', o.text]),
        ...(section.table ? section.table.rows.flat() : []),
        ...(section.closingParagraphs ?? []),
      ]),
      chapter.disclaimer ?? '',
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(q);
  });
}

export function getTutorialChapterBySlug(
  chapters: TutorialChapter[],
  slug?: string
): TutorialChapter | null {
  if (!slug) {
    return null;
  }
  const normalized = slug.trim().toLowerCase();
  return chapters.find((chapter) => chapter.slug.toLowerCase() === normalized) ?? null;
}

export function getTutorialNeighbors(
  chapters: TutorialChapter[],
  slug?: string
): {
  current: TutorialChapter | null;
  prev: TutorialChapter | null;
  next: TutorialChapter | null;
  index: number;
} {
  if (!slug) {
    return { current: null, prev: null, next: null, index: -1 };
  }
  const normalized = slug.trim().toLowerCase();
  const index = chapters.findIndex((chapter) => chapter.slug.toLowerCase() === normalized);
  if (index < 0) {
    return { current: null, prev: null, next: null, index: -1 };
  }

  return {
    current: chapters[index],
    prev: index > 0 ? chapters[index - 1] : null,
    next: index < chapters.length - 1 ? chapters[index + 1] : null,
    index,
  };
}
