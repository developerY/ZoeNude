import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterArticles,
  filterBeautyTips,
  filterBlogPosts,
  filterCodexEntries,
  getArticleNeighbors,
  getCategoryCounts,
  getTipGroupCounts,
  countSavedBySection,
} from './editorialFilters';
import type {
  BlogPost,
  IngredientCodexEntry,
  JournalArticle,
  QuickBeautyTip,
} from '../types';

const SAMPLE_ARTICLES: JournalArticle[] = [
  {
    id: 'art-01',
    slug: 'art-of-epidermal-melt',
    monographNumber: '01',
    title: 'The Art of Epidermal Melt',
    subtitle: 'Bio-Lipid Temperature Activation',
    category: 'APPLICATION TIPS',
    categoryLabel: 'Application Tips',
    readTime: '4 min read',
    heroImage: '/img/1.jpg',
    excerpt: 'Warm bio-lipid foundation on fingertips.',
    atelierRule: 'Rule 01 · Body temperature is the catalyst.',
    contentParagraphs: ['Paragraph 1'],
    keyTips: ['Tip 1'],
    skinConcerns: ['DEHYDRATED_BARRIER', 'TEXTURE_PORES'],
    climateFit: ['ARID_COLD', 'TEMPERATE'],
    relatedProductIds: ['skin-veil-luminous-tint'],
  },
  {
    id: 'art-02',
    slug: 'vascular-undertone-vs-surface-flush',
    monographNumber: '02',
    title: 'Vascular Undertones vs. Surface Redness',
    subtitle: 'True Living Undertone',
    category: 'SHADE & COLOR SCIENCE',
    categoryLabel: 'Color Science',
    readTime: '5 min read',
    heroImage: '/img/2.jpg',
    excerpt: 'Match the clavicle, not flushed cheeks.',
    atelierRule: 'Rule 02 · Match where windburn cannot fool you.',
    contentParagraphs: ['Paragraph 1'],
    keyTips: ['Tip 1'],
    skinConcerns: ['ROSACEA_FLUSH', 'DULL_PIGMENT'],
    climateFit: ['ALL'],
    relatedProductIds: ['skin-veil-luminous-tint'],
  },
  {
    id: 'art-04',
    slug: 'micro-algae-vs-synthetic-silicones',
    monographNumber: '04',
    title: 'Botanical Lipids vs. Synthetic Silicones',
    subtitle: 'Breathable Wear',
    category: 'BIOMIMETIC SCIENCE',
    categoryLabel: 'Biomimetic Science',
    readTime: '6 min read',
    heroImage: '/img/4.jpg',
    excerpt: 'Polar botanical lipids outlast volatile silicone.',
    atelierRule: 'Rule 04 · Choose bio-identical carriers.',
    contentParagraphs: ['Paragraph 1'],
    keyTips: ['Tip 1'],
    skinConcerns: ['DEHYDRATED_BARRIER'],
    climateFit: ['HUMID_HEAT', 'URBAN_POLLUTION'],
    relatedProductIds: ['bio-lipid-restorative-primer'],
  },
];

const SAMPLE_TIPS: QuickBeautyTip[] = [
  {
    id: 'tip-01',
    number: '01',
    title: 'The Fingertip Warm-Press',
    tagline: 'Melt, do not buff',
    tip: 'Press between fingertips for 3 seconds.',
    whyItWorks: 'Lowers surface tension.',
    avoidMistake: 'Back of hand absorption.',
    category: 'Application Technique',
    technique: 'Thermal Activation',
    tipGroup: 'APPLICATION',
    ritualTiming: 'MORNING',
    image: '/img/1.jpg',
    imageAlt: 'Fingertips',
  },
  {
    id: 'tip-05',
    number: '05',
    title: 'The 60-Second Damp-Skin Window',
    tagline: 'Seal water before evaporation',
    tip: 'Apply humectants on damp skin.',
    whyItWorks: 'Prevents TEWL spike.',
    avoidMistake: 'Applying on bone-dry skin.',
    category: 'Skin Prep',
    technique: 'Moisture Sandwich',
    tipGroup: 'BARRIER',
    ritualTiming: 'BOTH',
    image: '/img/5.jpg',
    imageAlt: 'Ceramide cream',
  },
  {
    id: 'tip-09',
    number: '09',
    title: 'The 45-Second Dry-Oil Emulsion',
    tagline: 'Dissolve lipids without friction',
    tip: 'Massage oil on dry skin then emulsify with lukewarm water.',
    whyItWorks: 'Dissolves hydrophobic UV filters gently.',
    avoidMistake: 'Steaming hot water.',
    category: 'Evening Cleansing',
    technique: 'Zero-Friction Emulsion',
    tipGroup: 'BARRIER',
    ritualTiming: 'EVENING',
    image: '/img/9.jpg',
    imageAlt: 'Cleansing oil emulsion',
  },
  {
    id: 'tip-11',
    number: '11',
    title: 'The Cushion-Press UV Top-Up',
    tagline: 'Reapply without lifting pigment',
    tip: 'Stamp fluid SPF vertically over set complexion veil.',
    whyItWorks: 'Preserves mineral micro-dispersion.',
    avoidMistake: 'Dragging wax sunscreen sticks.',
    category: 'Photoprotection',
    technique: 'Vertical UV Stamping',
    tipGroup: 'UV',
    ritualTiming: 'MORNING',
    image: '/img/11.jpg',
    imageAlt: 'Cushion UV puff',
  },
];

const SAMPLE_BLOG: BlogPost[] = [
  {
    id: 'blog-01',
    slug: 'myth-of-the-10-step-routine',
    level: 1,
    levelLabel: 'Level 01',
    track: 'FOUNDATIONS',
    trackLabel: 'Philosophy & Foundations',
    title: 'The Myth of the 10-Step Routine',
    readTime: '8 min read',
    heroImage: '/img/b1.jpg',
    imageCaption: 'Caption',
    excerpt: 'Restraint over overload.',
    keyTakeaway: 'Calm skin wins.',
    introParagraphs: ['Intro'],
    sections: [{ id: 's1', heading: 'Skip-Care Discipline' }],
    relatedProductIds: [],
  },
  {
    id: 'blog-05',
    slug: 'why-korean-sunscreens-feel-like-serums',
    level: 5,
    levelLabel: 'Level 05',
    track: 'BARRIER_UV',
    trackLabel: 'Photoprotection Chemistry',
    title: 'Why Korean Sunscreens Feel Like Serums',
    readTime: '9 min read',
    heroImage: '/img/b5.jpg',
    imageCaption: 'Caption',
    excerpt: 'Next-gen UV filters.',
    keyTakeaway: 'SPF 50+ PA++++.',
    introParagraphs: ['Intro'],
    sections: [{ id: 's1', heading: 'Tinosorb S & Uvinul A Plus' }],
    relatedProductIds: [],
  },
];

const SAMPLE_CODEX: IngredientCodexEntry[] = [
  {
    id: 'ing-01',
    inciName: 'Squalane (Bio-Fermented Plant)',
    commonName: 'Fermented Sugarcane Squalane',
    origin: 'Sugarcane',
    biomimeticRole: 'Mirrors human sebum.',
    replacesSynthetic: 'Cyclopentasiloxane',
    clinicalBenefit: 'Weightless hydration.',
    skinAffinity: 'Bio-Identical Lipid',
    featuredInProducts: ['Skin Veil Luminous Tint'],
  },
  {
    id: 'ing-06',
    inciName: 'Oryza Sativa (Micro-Milled Rice Starch)',
    commonName: 'Squalane-Coated Spherical Starch',
    origin: 'Botanical Micro-Spheres',
    biomimeticRole: 'Diffuses T-zone shine.',
    replacesSynthetic: 'Uncoated Talc',
    clinicalBenefit: 'Zero flashback.',
    skinAffinity: 'Lipid-Coated Diffuser',
    featuredInProducts: ['Alabaster Silk Finishing Powder'],
  },
];

test('filterArticles combines category, concern, climate, search, and saved filters cleanly', () => {
  const byCategory = filterArticles(SAMPLE_ARTICLES, {
    category: 'SHADE & COLOR SCIENCE',
    concern: 'ALL',
    climate: 'ALL',
    searchQuery: '',
    showSavedOnly: false,
    savedIds: [],
  });
  assert.deepEqual(byCategory.map((a) => a.id), ['art-02']);

  // Climate 'HUMID_HEAT' should match explicit 'HUMID_HEAT' AND universal 'ALL' climate articles
  const byClimate = filterArticles(SAMPLE_ARTICLES, {
    category: 'ALL',
    concern: 'ALL',
    climate: 'HUMID_HEAT',
    searchQuery: '',
    showSavedOnly: false,
    savedIds: [],
  });
  assert.deepEqual(byClimate.map((a) => a.id), ['art-02', 'art-04']);

  // Saved-only with concern filter
  const savedDehydrated = filterArticles(SAMPLE_ARTICLES, {
    category: 'ALL',
    concern: 'DEHYDRATED_BARRIER',
    climate: 'ALL',
    searchQuery: 'fingertips',
    showSavedOnly: true,
    savedIds: ['art-01', 'art-02'],
  });
  assert.deepEqual(savedDehydrated.map((a) => a.id), ['art-01']);
});

test('filterBeautyTips respects ritual timing (including BOTH and EVENING-only), group, and search query', () => {
  const eveningTips = filterBeautyTips(SAMPLE_TIPS, {
    group: 'ALL',
    ritualTiming: 'EVENING',
    searchQuery: '',
    showSavedOnly: false,
    savedIds: [],
  });
  assert.deepEqual(eveningTips.map((t) => t.id), ['tip-05', 'tip-09']);

  const morningTips = filterBeautyTips(SAMPLE_TIPS, {
    group: 'ALL',
    ritualTiming: 'MORNING',
    searchQuery: '',
    showSavedOnly: false,
    savedIds: [],
  });
  assert.deepEqual(morningTips.map((t) => t.id), ['tip-01', 'tip-05', 'tip-11']);

  const uvTips = filterBeautyTips(SAMPLE_TIPS, {
    group: 'UV',
    ritualTiming: 'ALL',
    searchQuery: '',
    showSavedOnly: false,
    savedIds: [],
  });
  assert.deepEqual(uvTips.map((t) => t.id), ['tip-11']);

  const searchAvoid = filterBeautyTips(SAMPLE_TIPS, {
    group: 'APPLICATION',
    ritualTiming: 'ALL',
    searchQuery: 'dorsal',
    showSavedOnly: false,
    savedIds: [],
  });
  assert.equal(searchAvoid.length, 0);

  const searchMistake = filterBeautyTips(SAMPLE_TIPS, {
    group: 'APPLICATION',
    ritualTiming: 'ALL',
    searchQuery: 'back of hand',
    showSavedOnly: false,
    savedIds: [],
  });
  assert.deepEqual(searchMistake.map((t) => t.id), ['tip-01']);
});

test('filterBlogPosts matches section headings, level numbers, and tracks', () => {
  const bySection = filterBlogPosts(SAMPLE_BLOG, {
    track: 'ALL',
    searchQuery: 'Tinosorb',
    showSavedOnly: false,
    savedIds: [],
  });
  assert.deepEqual(bySection.map((p) => p.id), ['blog-05']);

  const byLevel = filterBlogPosts(SAMPLE_BLOG, {
    track: 'FOUNDATIONS',
    searchQuery: 'level 1',
    showSavedOnly: false,
    savedIds: [],
  });
  assert.deepEqual(byLevel.map((p) => p.id), ['blog-01']);
});

test('filterCodexEntries filters by skin affinity and synthetic replacement query', () => {
  const talcMatches = filterCodexEntries(SAMPLE_CODEX, 'ALL', 'talc');
  assert.deepEqual(talcMatches.map((e) => e.id), ['ing-06']);

  const lipidOnly = filterCodexEntries(SAMPLE_CODEX, 'Bio-Identical Lipid', '');
  assert.deepEqual(lipidOnly.map((e) => e.id), ['ing-01']);
});

test('getArticleNeighbors returns accurate previous/next monograph entries', () => {
  const first = getArticleNeighbors(SAMPLE_ARTICLES, 'art-01');
  assert.equal(first.prev, null);
  assert.equal(first.next?.id, 'art-02');
  assert.equal(first.index, 0);

  const middle = getArticleNeighbors(SAMPLE_ARTICLES, 'art-02');
  assert.equal(middle.prev?.id, 'art-01');
  assert.equal(middle.next?.id, 'art-04');

  const last = getArticleNeighbors(SAMPLE_ARTICLES, 'art-04');
  assert.equal(last.prev?.id, 'art-02');
  assert.equal(last.next, null);
});

test('getCategoryCounts and countSavedBySection compute exact counts', () => {
  const counts = getCategoryCounts(SAMPLE_ARTICLES);
  assert.equal(counts.ALL, 3);
  assert.equal(counts['APPLICATION TIPS'], 1);
  assert.equal(counts['SHADE & COLOR SCIENCE'], 1);
  assert.equal(counts['BIOMIMETIC SCIENCE'], 1);
  assert.equal(counts['SKIN PREP'], 0);

  const tipCounts = getTipGroupCounts(SAMPLE_TIPS);
  assert.deepEqual(tipCounts, {
    ALL: 4,
    APPLICATION: 1,
    COLOR: 0,
    BARRIER: 2,
    UV: 1,
  });

  const saved = countSavedBySection(['art-01', 'tip-05', 'blog-05'], {
    articles: SAMPLE_ARTICLES,
    tips: SAMPLE_TIPS,
    blogPosts: SAMPLE_BLOG,
  });
  assert.deepEqual(saved, { articles: 1, tips: 1, blog: 1, total: 3 });
});
