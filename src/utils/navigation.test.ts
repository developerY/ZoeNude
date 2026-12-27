import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS } from '../data/cosmeticsData';
import {
  SHOP_CATEGORIES,
  getShopCategoryBySlug,
  getShopCategoryByValue,
  getShopPathForCategory,
  resolveLegacyJournalRedirect,
  searchSiteIndex,
  SITE_PAGES,
} from './navigation';
import { BlogPost, IngredientCodexEntry, JournalArticle, QuickBeautyTip } from '../types';

test('Every non-ALL shop category in SHOP_CATEGORIES matches at least one real product', () => {
  const nonAll = SHOP_CATEGORIES.filter((c) => c.value !== 'ALL');
  assert.ok(nonAll.length >= 5, 'Should define at least 5 real shop categories');
  for (const cat of nonAll) {
    const matches = PRODUCTS.filter((p) => p.category === cat.value);
    assert.ok(
      matches.length > 0,
      `Shop category "${cat.label}" (${cat.value}) has zero matching products`
    );
  }
});

test('getShopCategoryBySlug and getShopPathForCategory round-trip cleanly', () => {
  const veil = getShopCategoryBySlug('complexion-veil');
  assert.equal(veil.value, 'COMPLEXION VEIL');
  assert.equal(getShopPathForCategory(veil.value), '/shop/complexion-veil');

  const fallback = getShopCategoryBySlug('non-existent-slug');
  assert.equal(fallback.value, 'ALL');
  assert.equal(getShopCategoryByValue('ALL').to, '/shop');
});

test('resolveLegacyJournalRedirect maps legacy query params and hashes to clean routes', () => {
  assert.equal(
    resolveLegacyJournalRedirect('?tab=articles&article=art-of-epidermal-melt'),
    '/editorial/articles/art-of-epidermal-melt'
  );
  assert.equal(
    resolveLegacyJournalRedirect('?tab=tips'),
    '/editorial/tips'
  );
  assert.equal(
    resolveLegacyJournalRedirect('?tab=tips', '#ingredient-codex'),
    '/editorial/codex'
  );
  assert.equal(
    resolveLegacyJournalRedirect('?tab=blog'),
    '/editorial/science'
  );
  assert.equal(
    resolveLegacyJournalRedirect('?post=level-1-korean-skincare-philosophy'),
    '/editorial/science/level-1-korean-skincare-philosophy'
  );
  assert.equal(
    resolveLegacyJournalRedirect('?category=APPLICATION TIPS'),
    '/editorial?category=APPLICATION%20TIPS'
  );
  assert.equal(resolveLegacyJournalRedirect(''), '/editorial');
});

test('searchSiteIndex returns curated defaults on empty query and grouped matches on keyword search', () => {
  const sampleArticles: JournalArticle[] = [
    {
      id: 'art-1',
      slug: 'art-of-epidermal-melt',
      monographNumber: '01',
      title: 'The Art of the Epidermal Melt',
      subtitle: 'Fingertip warmth application',
      category: 'APPLICATION TIPS',
      categoryLabel: 'Application Tips',
      readTime: '6 min read',
      heroImage: '/img.jpg',
      excerpt: 'Apply serum tint with ring-finger warmth.',
      atelierRule: 'Warm on back of hand first.',
      contentParagraphs: ['Body'],
      keyTips: ['Tip'],
      relatedProductIds: ['skin-veil-luminous-tint'],
    },
  ];
  const sampleTips: QuickBeautyTip[] = [
    {
      id: 'tip-01',
      number: '01',
      title: 'Warm the Pigment First',
      tagline: 'Fingertip melt',
      tip: 'Warm squalane tint on your hand before pressing into skin.',
      whyItWorks: 'Matches skin temperature.',
      avoidMistake: 'Avoid dry sponges.',
      category: 'Application',
      technique: 'Thermal melt',
      tipGroup: 'APPLICATION',
      ritualTiming: 'MORNING',
      image: '/tip.jpg',
      imageAlt: 'Warm pigment',
    },
  ];
  const sampleBlogs: BlogPost[] = [
    {
      id: 'blog-1',
      slug: 'lipid-barrier-science',
      level: 3,
      levelLabel: 'Level 03',
      track: 'BARRIER_UV',
      trackLabel: 'Barrier & UV',
      title: 'The Lipid Barrier Matrix',
      readTime: '8 min read',
      heroImage: '/blog.jpg',
      imageCaption: 'Caption',
      excerpt: 'Ceramides, cholesterol, and free fatty acids.',
      keyTakeaway: 'Respect the 3:1:1 lipid ratio.',
      introParagraphs: ['Intro'],
      sections: [],
      relatedProductIds: [],
    },
  ];
  const sampleCodex: IngredientCodexEntry[] = [
    {
      id: 'squalane',
      inciName: 'Squalane (Sugarcane Derived)',
      commonName: 'Bio-Identical Squalane',
      origin: 'Fermented Sugarcane',
      biomimeticRole: 'Mimics human sebum squalene',
      replacesSynthetic: 'Cyclopentasiloxane',
      clinicalBenefit: 'Reduces TEWL without clogging pores',
      skinAffinity: 'All Skin Types',
      featuredInProducts: ['Skin Veil Luminous Tint'],
    },
  ];

  const defaultHits = searchSiteIndex('', {
    products: PRODUCTS,
    articles: sampleArticles,
    tips: sampleTips,
    blogPosts: sampleBlogs,
    codex: sampleCodex,
  });
  assert.ok(defaultHits.length >= 6);
  assert.ok(defaultHits.some((item) => item.group === 'Pages'));
  assert.ok(defaultHits.some((item) => item.group === 'Formulations'));

  const squalaneHits = searchSiteIndex('squalane', {
    products: PRODUCTS,
    articles: sampleArticles,
    tips: sampleTips,
    blogPosts: sampleBlogs,
    codex: sampleCodex,
  });
  assert.ok(
    squalaneHits.some((item) => item.group === 'INCI Codex' && item.to.includes('/editorial/codex'))
  );
  assert.ok(
    squalaneHits.some((item) => item.group === 'Formulations' && item.to.startsWith('/product/'))
  );
  assert.ok(
    squalaneHits.some((item) => item.group === 'Beauty Tips' && item.to === '/editorial/tips#tip-01')
  );

  // Verify every static SITE_PAGE starts with /
  for (const page of SITE_PAGES) {
    assert.ok(page.to.startsWith('/'), `Page ${page.id} route must start with /`);
  }
});

test('All ZoeNude catalog products use local ZoeNude product photography with no Unsplash stock URLs', () => {
  assert.equal(PRODUCTS.length, 7);
  assert.ok(
    PRODUCTS.some((p) => p.id === 'zoenude-atelier-brush-set' && p.category === 'BRUSHES & TOOLS'),
    'Catalog should include the single ZoeNude Atelier Brush Set'
  );
  const ids = new Set<string>();
  for (const product of PRODUCTS) {
    assert.ok(!ids.has(product.id), `Duplicate product id ${product.id}`);
    ids.add(product.id);
    assert.ok(
      product.image.startsWith('/assets/products/zoe-'),
      `Product "${product.title}" must use a local ZoeNude image, got: ${product.image}`
    );
    assert.ok(
      !product.image.includes('unsplash.com'),
      `Product "${product.title}" must not reference Unsplash stock imagery`
    );
    assert.ok(product.shades.length > 0, `Product "${product.title}" must have at least one shade`);
  }
});

