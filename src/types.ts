export interface Shade {
  id: string;
  name: string;
  code: string;
  hex: string;
  undertone: 'Warm' | 'Neutral' | 'Cool' | 'Olive';
  spectrum: 'Fair' | 'Light-Med' | 'Tan' | 'Deep';
  description: string;
}

export interface Product {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  badge?: string;
  price: number;
  rating: number;
  reviewsCount: number;
  description: string;
  longDescription: string;
  keyIngredients: string[];
  benefits: string[];
  image: string;
  shades: Shade[];
  isBestSeller?: boolean;
  volume?: string;
}

export interface CartItem {
  id: string;
  productId: string;
  title: string;
  price: number;
  shade: Shade;
  quantity: number;
  image: string;
  category: string;
}

export interface Pillar {
  number: string;
  tag: string;
  badge?: string;
  title: string;
  description: string;
  extendedStory: string;
  image: string;
  isDarkCard?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  shadeWorn: string;
  quote: string;
  rating: number;
  avatar: string;
  skinType?: string;
}

export interface CommunityPost {
  id: string;
  title: string;
  author: string;
  image: string;
  tag: string;
  likes: number;
}

export type JournalCategory =
  | 'ALL'
  | 'APPLICATION TIPS'
  | 'BIOMIMETIC SCIENCE'
  | 'LIVING RITUALS'
  | 'SHADE & COLOR SCIENCE'
  | 'SKIN PREP';

export type SkinConcern =
  | 'ALL'
  | 'DEHYDRATED_BARRIER'
  | 'ROSACEA_FLUSH'
  | 'MATURE_LINES'
  | 'TEXTURE_PORES'
  | 'DULL_PIGMENT';

export type SkinClimate =
  | 'ALL'
  | 'ARID_COLD'
  | 'HUMID_HEAT'
  | 'TEMPERATE'
  | 'URBAN_POLLUTION';

export interface ClinicalStudyMetric {
  metric: string;
  label: string;
  context: string;
  duration: string;
  verifiedBy: string;
}

export interface RoutineCapsule {
  bundleTitle: string;
  savingsNote: string;
  discountPercent: number;
  productIds: string[];
}

export type BlogTrack =
  | 'ALL'
  | 'FOUNDATIONS'
  | 'BARRIER_UV'
  | 'ACTIVES_FERMENTS'
  | 'DELIVERY_BIOTECH';

export interface BlogTableData {
  headers: string[];
  rows: string[][];
}

export interface BlogCascadeStep {
  molecule: string;
  conversion?: string;
}

export interface BlogSectionBlock {
  id: string;
  heading: string;
  paragraphs?: string[];
  bullets?: { lead?: string; text: string }[];
  ordered?: { lead?: string; text: string }[];
  table?: BlogTableData;
  cascade?: BlogCascadeStep[];
  closingParagraphs?: string[];
}

export interface BlogPost {
  id: string;
  slug: string;
  level: number;
  levelLabel: string;
  track: Exclude<BlogTrack, 'ALL'>;
  trackLabel: string;
  title: string;
  readTime: string;
  heroImage: string;
  imageCaption: string;
  imageFocus?: string;
  excerpt: string;
  keyTakeaway: string;
  introParagraphs: string[];
  sections: BlogSectionBlock[];
  relatedProductIds: string[];
}

export type TipGroup = 'ALL' | 'APPLICATION' | 'COLOR' | 'BARRIER' | 'UV';
export type TipRitualTiming = 'ALL' | 'MORNING' | 'EVENING';

export interface JournalArticle {
  id: string;
  slug: string;
  monographNumber?: string;
  title: string;
  subtitle: string;
  category: JournalCategory;
  categoryLabel: string;
  readTime: string;
  heroImage: string;
  imageCaption?: string;
  imageFocus?: string;
  excerpt: string;
  atelierRule: string;
  contentParagraphs: string[];
  keyTips: string[];
  scientificNote?: string;
  clinicalStudy?: ClinicalStudyMetric;
  routineCapsule?: RoutineCapsule;
  skinConcerns?: SkinConcern[];
  climateFit?: SkinClimate[];
  pullQuote?: string;
  steps?: {
    stepNumber: string;
    title: string;
    description: string;
  }[];
  relatedProductIds: string[];
}

export interface QuickBeautyTip {
  id: string;
  number: string;
  title: string;
  tagline: string;
  tip: string;
  whyItWorks: string;
  avoidMistake: string;
  category: string;
  technique: string;
  tipGroup: Exclude<TipGroup, 'ALL'>;
  ritualTiming: 'MORNING' | 'EVENING' | 'BOTH';
  image: string;
  imageAlt: string;
  imageFocus?: string;
  relatedTarget?: {
    type: 'article' | 'blog';
    slug: string;
    label: string;
  };
  skinConcern?: SkinConcern;
}

export interface IngredientCodexEntry {
  id: string;
  inciName: string;
  commonName: string;
  origin: string;
  biomimeticRole: string;
  replacesSynthetic: string;
  clinicalBenefit: string;
  skinAffinity: string;
  featuredInProducts: string[];
}


