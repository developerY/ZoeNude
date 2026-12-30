import {
  BlogPost,
  IngredientCodexEntry,
  JournalArticle,
  Product,
  QuickBeautyTip,
} from '../types';
import type { TutorialChapter } from '../data/skincareTutorialData';

export interface ShopCategoryMeta {
  slug: string;
  value: string;
  label: string;
  shortLabel: string;
  description: string;
  to: string;
}

export const SHOP_CATEGORIES: ShopCategoryMeta[] = [
  {
    slug: 'all',
    value: 'ALL',
    label: 'All Formulations',
    shortLabel: 'All',
    description: 'Complete biomimetic makeup and skin-first atelier collection.',
    to: '/shop',
  },
  {
    slug: 'complexion-veil',
    value: 'COMPLEXION VEIL',
    label: 'Complexion Veil',
    shortLabel: 'Complexion',
    description: 'Weightless 94% bio-lipid serum tints and silicone-free restorative primers.',
    to: '/shop/complexion-veil',
  },
  {
    slug: 'lip-care',
    value: 'LIP CARE · SATIN',
    label: 'Lip Care · Satin',
    shortLabel: 'Lip Care',
    description: 'Ceramide-infused conditioning nudes housed in refillable bamboo vessels.',
    to: '/shop/lip-care',
  },
  {
    slug: 'cheek-lip',
    value: 'CHEEK & LIP',
    label: 'Cheek & Lip',
    shortLabel: 'Cheek & Lip',
    description: 'Cold-pressed moringa multi-sticks for effortless translucent flush.',
    to: '/shop/cheek-lip',
  },
  {
    slug: 'setting-essence',
    value: 'SETTING ESSENCE',
    label: 'Setting Essence',
    shortLabel: 'Setting',
    description: 'Micro-milled Japanese rice starch and squalane diffusing powders.',
    to: '/shop/setting-essence',
  },
  {
    slug: 'eyes-brows',
    value: 'EYES & BROWS',
    label: 'Eyes & Brows',
    shortLabel: 'Eyes & Brows',
    description: 'Peptide-conditioned waxes for flexible, feathery architectural hold.',
    to: '/shop/eyes-brows',
  },
  {
    slug: 'brushes-tools',
    value: 'BRUSHES & TOOLS',
    label: 'Brushes & Tools',
    shortLabel: 'Brush Set',
    description: 'Precision-turned 100% natural bamboo handles paired with ultra-soft vegan micro-fibers.',
    to: '/shop/brushes-tools',
  },
];

export function getShopCategoryBySlug(slug?: string): ShopCategoryMeta {
  if (!slug) return SHOP_CATEGORIES[0];
  const normalized = slug.trim().toLowerCase();
  return (
    SHOP_CATEGORIES.find((cat) => cat.slug === normalized) || SHOP_CATEGORIES[0]
  );
}

export function getShopCategoryByValue(categoryValue?: string | null): ShopCategoryMeta {
  if (!categoryValue || categoryValue === 'ALL') return SHOP_CATEGORIES[0];
  const normalized = categoryValue.trim().toUpperCase();
  return (
    SHOP_CATEGORIES.find((cat) => cat.value.toUpperCase() === normalized) ||
    SHOP_CATEGORIES[0]
  );
}

export function getShopPathForCategory(categoryValue: string): string {
  return getShopCategoryByValue(categoryValue).to;
}

export interface SectionNavItem {
  label: string;
  to: string;
  end?: boolean;
  activePrefix?: string;
  meta?: string;
}

export const STUDIO_SUB_NAV: SectionNavItem[] = [
  { label: 'Studio Overview', to: '/studio', end: true, meta: 'Hub' },
  { label: 'Shade Finder', to: '/studio/shade-finder', meta: '24 Shades' },
  { label: 'How It Helps', to: '/studio/transformations', meta: 'Guides' },
];

export const HOUSE_SUB_NAV: SectionNavItem[] = [
  { label: 'AI Bio-Lab', to: '/about', end: true },
  { label: 'The Manifesto', to: '/manifesto' },
  { label: 'Tech & Packaging', to: '/about/tech' },
  { label: 'Use Cases', to: '/use-cases' },
  { label: 'Contact Labs', to: '/about/contact' },
];

export function getEditorialSubNav(counts: {
  articles: number;
  tips: number;
  codex: number;
  science: number;
  tutorials?: number;
}): SectionNavItem[] {
  return [
    {
      label: 'Articles',
      to: '/editorial',
      end: true,
      activePrefix: '/editorial/articles',
      meta: `${counts.articles}`,
    },
    {
      label: 'Tutorials',
      to: '/editorial/tutorials',
      activePrefix: '/editorial/tutorials',
      meta: `${counts.tutorials ?? 7} Pages`,
    },
    { label: 'Beauty Tips', to: '/editorial/tips', meta: `${counts.tips} Rules` },
    { label: 'INCI Codex', to: '/editorial/codex', meta: `${counts.codex}` },
    { label: 'Science Blog', to: '/editorial/science', meta: `L01–L${counts.science}` },
  ];
}

/**
 * Resolves legacy /journal?... and /blog?post=... URLs into clean first-class routes.
 */
export function resolveLegacyJournalRedirect(
  search: string,
  hash: string = ''
): string {
  const params = new URLSearchParams(search);
  const article = params.get('article');
  const post = params.get('post');
  const tab = params.get('tab');
  const category = params.get('category');

  if (article) {
    return `/editorial/articles/${encodeURIComponent(article)}`;
  }
  if (post) {
    return `/editorial/science/${encodeURIComponent(post)}`;
  }
  if (hash === '#ingredient-codex') {
    return '/editorial/codex';
  }
  if (tab === 'tips' || hash === '#tips') {
    return '/editorial/tips';
  }
  if (tab === 'blog') {
    return '/editorial/science';
  }
  if (category) {
    return `/editorial?category=${encodeURIComponent(category)}`;
  }
  return '/editorial';
}

export type CommandSearchGroup =
  | 'Pages'
  | 'Formulations'
  | 'Tutorials'
  | 'Articles'
  | 'Beauty Tips'
  | 'Science Blog'
  | 'INCI Codex';

export interface CommandSearchItem {
  id: string;
  group: CommandSearchGroup;
  title: string;
  subtitle: string;
  to: string;
  meta?: string;
  image?: string;
}

export interface SitePageEntry {
  id: string;
  title: string;
  subtitle: string;
  to: string;
  keywords: string[];
  meta: string;
}

export const SITE_PAGES: SitePageEntry[] = [
  {
    id: 'page-home',
    title: 'Atelier Home',
    subtitle: 'ZOE Nude Cosmetics flagship overview and living skin collections',
    to: '/',
    keywords: ['home', 'start', 'main', 'zoe'],
    meta: 'Home',
  },
  {
    id: 'page-shop',
    title: 'Shop All Formulations',
    subtitle: 'Complexion Veil, Lip Cashmere, Multi-Sticks & Finishing Essences',
    to: '/shop',
    keywords: ['shop', 'store', 'buy', 'products', 'catalog', 'collection'],
    meta: 'Shop',
  },
  {
    id: 'page-studio',
    title: 'Complexion Studio',
    subtitle: 'Shade intelligence, live transformations, swatch trio & living skin ritual',
    to: '/studio',
    keywords: ['studio', 'complexion', 'diagnostic', 'trio', 'ritual'],
    meta: 'Studio',
  },
  {
    id: 'page-shade-finder',
    title: 'Biomimetic Shade Finder',
    subtitle: 'Interactive depth matrix, undertone calibration & 90-second match quiz',
    to: '/studio/shade-finder',
    keywords: ['shade', 'finder', 'quiz', 'undertone', 'color', 'match'],
    meta: 'Studio',
  },
  {
    id: 'page-transformations',
    title: 'How ZoeNude Formulations Help',
    subtitle: 'Illustrative skin-need examples and biomimetic formulation comparisons',
    to: '/studio/transformations',
    keywords: ['before', 'after', 'transformations', 'how it helps', 'guides', 'skin needs'],
    meta: 'Studio',
  },
  {
    id: 'page-editorial',
    title: 'Atelier Articles & Monographs',
    subtitle: 'In-depth guides on Epidermal Melt, undertone matching & skin prep',
    to: '/editorial',
    keywords: ['articles', 'monographs', 'guides', 'editorial', 'journal'],
    meta: 'Editorial',
  },
  {
    id: 'page-tutorials',
    title: 'Skincare Tutorials (7-Page Complete Guide)',
    subtitle: 'The Complete Science of Youthful Skin: hydration, workouts, diet, K-beauty, personalization & safety',
    to: '/editorial/tutorials',
    keywords: [
      'tutorial',
      'tutorials',
      'youthful skin',
      'hydration',
      'workouts',
      'diet',
      'korean skincare',
      'sunscreen',
      'retinoids',
      'fitzpatrick',
      'rosacea',
      'eczema',
      'budget',
      'melanoma',
      'red flags',
      'personalization',
    ],
    meta: 'Editorial',
  },
  {
    id: 'page-tips',
    title: 'Illustrated Beauty Tips Playbook',
    subtitle: '12 daily rules for breathable, non-settling living skin craft',
    to: '/editorial/tips',
    keywords: ['tips', 'rules', 'cheat sheet', 'playbook', 'application', 'spf'],
    meta: 'Editorial',
  },
  {
    id: 'page-codex',
    title: 'Biomimetic Ingredient Codex (INCI)',
    subtitle: 'Full formulation transparency and petrochemical replacements',
    to: '/editorial/codex',
    keywords: ['codex', 'ingredients', 'inci', 'squalane', 'ceramides', 'silicone-free'],
    meta: 'Editorial',
  },
  {
    id: 'page-science',
    title: 'Skincare Science Blog (10 Levels)',
    subtitle: 'Structured 10-level Korean skincare science curriculum',
    to: '/editorial/science',
    keywords: ['blog', 'science', 'korean', 'curriculum', 'levels', 'barrier', 'uv'],
    meta: 'Editorial',
  },
  {
    id: 'page-about',
    title: 'About the AI Bio-Cosmetology Lab',
    subtitle: 'Los Angeles & San Francisco R&D laboratories and BLF™ science',
    to: '/about',
    keywords: ['about', 'lab', 'los angeles', 'san francisco', 'company', 'story'],
    meta: 'House',
  },
  {
    id: 'page-manifesto',
    title: 'The Zoe Manifesto',
    subtitle: 'Five founding pillars of natural, unmasked living beauty',
    to: '/manifesto',
    keywords: ['manifesto', 'pillars', 'philosophy', 'ethos', 'values'],
    meta: 'House',
  },
  {
    id: 'page-tech',
    title: 'Tech & Infrastructure Hub',
    subtitle: 'Compostable bamboo packaging engineering & NFC retail architecture',
    to: '/about/tech',
    keywords: ['tech', 'technology', 'infrastructure', 'innovation'],
    meta: 'Tech',
  },
  {
    id: 'page-packaging',
    title: 'Packaging Innovation',
    subtitle: 'Nude by Nature — reusable 100% bamboo resin vessels',
    to: '/about/tech/packaging',
    keywords: ['packaging', 'bamboo', 'refill', 'compostable', 'sustainability'],
    meta: 'Tech',
  },
  {
    id: 'page-packaging-engineering',
    title: 'Biocompostable Engineering',
    subtitle: 'PHA polymers, Sulapac, moisture barriers & precision molding specs',
    to: '/about/tech/packaging/engineering',
    keywords: ['engineering', 'pha', 'sulapac', 'materials', 'manufacturing'],
    meta: 'Tech',
  },
  {
    id: 'page-distribution',
    title: 'Distribution Architecture',
    subtitle: 'Zoe Nude app, cloud authorization & self-powered NFC dispensers',
    to: '/about/tech/distribution',
    keywords: ['distribution', 'nfc', 'dispenser', 'vending', 'cloud', 'app'],
    meta: 'Tech',
  },
  {
    id: 'page-use-cases',
    title: 'Real-World Use Cases',
    subtitle: 'Intended skin conditions, climates, and daily application scenarios',
    to: '/use-cases',
    keywords: ['use cases', 'scenarios', 'skin types', 'climates', 'routines', 'redness', 'dry', 'mature'],
    meta: 'Use Cases',
  },
  {
    id: 'page-contact',
    title: 'Contact California Labs & Concierge',
    subtitle: 'Direct inquiry form for Los Angeles & San Francisco ateliers',
    to: '/about/contact',
    keywords: ['contact', 'support', 'email', 'concierge', 'help', 'press'],
    meta: 'Concierge',
  },
];

export interface SiteIndexData {
  products: Product[];
  articles: JournalArticle[];
  tips: QuickBeautyTip[];
  blogPosts: BlogPost[];
  codex: IngredientCodexEntry[];
  tutorials?: TutorialChapter[];
}

export function searchSiteIndex(
  query: string,
  data: SiteIndexData,
  maxPerGroup: number = 4
): CommandSearchItem[] {
  const q = query.trim().toLowerCase();

  if (!q) {
    // Curated quick-launch destinations when query is empty
    return [
      ...SITE_PAGES.filter((p) =>
        ['page-shop', 'page-studio', 'page-editorial', 'page-tutorials', 'page-tips', 'page-codex', 'page-science'].includes(p.id)
      ).map((p) => ({
        id: p.id,
        group: 'Pages' as const,
        title: p.title,
        subtitle: p.subtitle,
        to: p.to,
        meta: p.meta,
      })),
      ...data.products.slice(0, 3).map((prod) => ({
        id: `prod-${prod.id}`,
        group: 'Formulations' as const,
        title: prod.title,
        subtitle: prod.subtitle,
        to: `/product/${prod.id}`,
        meta: `$${prod.price}`,
        image: prod.image,
      })),
    ];
  }

  const results: CommandSearchItem[] = [];

  const matchedPages = SITE_PAGES.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.subtitle.toLowerCase().includes(q) ||
      p.keywords.some((k) => k.includes(q))
  ).slice(0, maxPerGroup);

  for (const p of matchedPages) {
    results.push({
      id: p.id,
      group: 'Pages',
      title: p.title,
      subtitle: p.subtitle,
      to: p.to,
      meta: p.meta,
    });
  }

  const matchedProducts = data.products
    .filter(
      (prod) =>
        prod.title.toLowerCase().includes(q) ||
        prod.subtitle.toLowerCase().includes(q) ||
        prod.category.toLowerCase().includes(q) ||
        prod.description.toLowerCase().includes(q) ||
        prod.keyIngredients.some((i) => i.toLowerCase().includes(q))
    )
    .slice(0, maxPerGroup);

  for (const prod of matchedProducts) {
    results.push({
      id: `prod-${prod.id}`,
      group: 'Formulations',
      title: prod.title,
      subtitle: `${prod.category} · ${prod.subtitle}`,
      to: `/product/${prod.id}`,
      meta: `$${prod.price}`,
      image: prod.image,
    });
  }

  const matchedTutorials = (data.tutorials ?? [])
    .filter(
      (tut) =>
        tut.title.toLowerCase().includes(q) ||
        tut.shortTitle.toLowerCase().includes(q) ||
        tut.subtitle.toLowerCase().includes(q) ||
        tut.excerpt.toLowerCase().includes(q) ||
        tut.pillarLabel.toLowerCase().includes(q) ||
        `page ${tut.pageNumber}`.includes(q)
    )
    .slice(0, maxPerGroup);

  for (const tut of matchedTutorials) {
    results.push({
      id: `tut-${tut.id}`,
      group: 'Tutorials',
      title: tut.title,
      subtitle: `${tut.pillarLabel} · ${tut.readTime}`,
      to: `/editorial/tutorials/${tut.slug}`,
      meta: `Page ${String(tut.pageNumber).padStart(2, '0')}`,
    });
  }

  const matchedArticles = data.articles
    .filter(
      (art) =>
        art.title.toLowerCase().includes(q) ||
        art.subtitle.toLowerCase().includes(q) ||
        art.excerpt.toLowerCase().includes(q) ||
        art.categoryLabel.toLowerCase().includes(q) ||
        art.atelierRule.toLowerCase().includes(q)
    )
    .slice(0, maxPerGroup);

  for (const art of matchedArticles) {
    results.push({
      id: `art-${art.id}`,
      group: 'Articles',
      title: art.title,
      subtitle: `${art.categoryLabel} · ${art.readTime}`,
      to: `/editorial/articles/${art.slug}`,
      meta: `Monograph ${art.monographNumber || '01'}`,
      image: art.heroImage,
    });
  }

  const matchedTips = data.tips
    .filter(
      (tip) =>
        tip.title.toLowerCase().includes(q) ||
        tip.tagline.toLowerCase().includes(q) ||
        tip.tip.toLowerCase().includes(q) ||
        tip.technique.toLowerCase().includes(q) ||
        tip.category.toLowerCase().includes(q)
    )
    .slice(0, maxPerGroup);

  for (const tip of matchedTips) {
    results.push({
      id: `tip-${tip.id}`,
      group: 'Beauty Tips',
      title: `Rule ${tip.number} — ${tip.title}`,
      subtitle: tip.tagline,
      to: `/editorial/tips#${tip.id}`,
      meta: tip.category,
      image: tip.image,
    });
  }

  const matchedBlogs = data.blogPosts
    .filter(
      (post) =>
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.trackLabel.toLowerCase().includes(q) ||
        `level ${post.level}`.includes(q)
    )
    .slice(0, maxPerGroup);

  for (const post of matchedBlogs) {
    results.push({
      id: `blog-${post.id}`,
      group: 'Science Blog',
      title: post.title,
      subtitle: `${post.trackLabel} · ${post.readTime}`,
      to: `/editorial/science/${post.slug}`,
      meta: `Level ${String(post.level).padStart(2, '0')}`,
      image: post.heroImage,
    });
  }

  const matchedCodex = data.codex
    .filter(
      (entry) =>
        entry.commonName.toLowerCase().includes(q) ||
        entry.inciName.toLowerCase().includes(q) ||
        entry.biomimeticRole.toLowerCase().includes(q) ||
        entry.replacesSynthetic.toLowerCase().includes(q) ||
        entry.skinAffinity.toLowerCase().includes(q)
    )
    .slice(0, maxPerGroup);

  for (const entry of matchedCodex) {
    results.push({
      id: `codex-${entry.id}`,
      group: 'INCI Codex',
      title: entry.commonName,
      subtitle: `${entry.inciName} · Replaces ${entry.replacesSynthetic}`,
      to: `/editorial/codex?ingredient=${encodeURIComponent(entry.id)}`,
      meta: entry.skinAffinity,
    });
  }

  return results;
}
