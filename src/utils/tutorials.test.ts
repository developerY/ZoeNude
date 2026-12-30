import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  SKINCARE_TUTORIAL_PAGES,
  TUTORIAL_PILLARS,
  TUTORIAL_SERIES_META,
} from '../data/skincareTutorialData';
import {
  filterTutorialChapters,
  getTutorialChapterBySlug,
  getTutorialNeighbors,
} from './tutorials';

test('Complete Skincare Tutorial splits cleanly into 7 sequential pages with unique slugs and rich sections', () => {
  assert.equal(SKINCARE_TUTORIAL_PAGES.length, 7);
  assert.equal(TUTORIAL_SERIES_META.totalPages, 7);

  const slugs = new Set<string>();
  SKINCARE_TUTORIAL_PAGES.forEach((chapter, idx) => {
    assert.equal(chapter.pageNumber, idx + 1);
    assert.ok(!slugs.has(chapter.slug), `Duplicate slug: ${chapter.slug}`);
    slugs.add(chapter.slug);
    assert.ok(chapter.title.length > 15);
    assert.ok(chapter.introParagraphs.length >= 1);
    assert.ok(chapter.sections.length >= 2);
    assert.ok(chapter.imageAlt.length > 20);
    assert.ok(chapter.imageCaption.length > 20);
  });
});

test('All five clinical evidence tables are preserved intact across Pages 04, 05, 06, and 07', () => {
  const page4 = getTutorialChapterBySlug(
    SKINCARE_TUTORIAL_PAGES,
    'nutrition-glycation-supplement-audit'
  );
  const page5 = getTutorialChapterBySlug(
    SKINCARE_TUTORIAL_PAGES,
    'korean-skincare-sunscreen-actives'
  );
  const page6 = getTutorialChapterBySlug(
    SKINCARE_TUTORIAL_PAGES,
    'regenerative-devices-daily-blueprints'
  );
  const page7 = getTutorialChapterBySlug(
    SKINCARE_TUTORIAL_PAGES,
    'personalization-budget-dermatology-red-flags'
  );

  assert.ok(page4 && page5 && page6 && page7);

  const supplementTable = page4.sections.find((s) => s.id === 'oral-supplement-audit')?.table;
  assert.ok(supplementTable);
  assert.equal(supplementTable.headers.length, 4);
  assert.equal(supplementTable.rows.length, 5);
  for (const row of supplementTable.rows) {
    assert.equal(row.length, 4);
  }

  const activesTable = page5.sections.find((s) => s.id === 'evidence-graded-topical-actives')?.table;
  assert.ok(activesTable);
  assert.equal(activesTable.headers.length, 4);
  assert.equal(activesTable.rows.length, 8);
  for (const row of activesTable.rows) {
    assert.equal(row.length, 4);
  }

  const weeklyTable = page6.sections.find((s) => s.id === 'evening-routine-and-weekly-cycle')?.table;
  assert.ok(weeklyTable);
  assert.equal(weeklyTable.headers.length, 4);
  assert.equal(weeklyTable.rows.length, 3);
  for (const row of weeklyTable.rows) {
    assert.equal(row.length, 4);
  }

  const phototypeTable = page7.sections.find(
    (s) => s.id === 'fitzpatrick-phototype-personalization'
  )?.table;
  assert.ok(phototypeTable);
  assert.equal(phototypeTable.headers.length, 4);
  assert.equal(phototypeTable.rows.length, 3);
  for (const row of phototypeTable.rows) {
    assert.equal(row.length, 4);
  }

  const budgetTable = page7.sections.find((s) => s.id === 'skincare-budget-blueprint')?.table;
  assert.ok(budgetTable);
  assert.equal(budgetTable.headers.length, 3);
  assert.equal(budgetTable.rows.length, 7);
  for (const row of budgetTable.rows) {
    assert.equal(row.length, 3);
  }

  const inSectionFigures = page7.sections.filter((s) => Boolean(s.figure));
  assert.equal(inSectionFigures.length, 3);
  assert.ok(page7.disclaimer && page7.disclaimer.includes('informational purposes only'));
});

test('All 10 generated editorial photographs for Skincare Tutorials exist on disk', () => {
  const expectedFiles = [
    'src/assets/images/tutorial_exposome_light_1798584192327.jpg',
    'src/assets/images/tutorial_hydration_barrier_1798584193581.jpg',
    'src/assets/images/tutorial_workouts_longevity_1798584194221.jpg',
    'src/assets/images/tutorial_nutrition_ferments_1798584195310.jpg',
    'src/assets/images/tutorial_korean_sunscreen_actives_1798584195661.jpg',
    'src/assets/images/tutorial_devices_ritual_blueprint_1798584195089.jpg',
    'src/assets/images/tutorial_personalization_hero_1798594958799.jpg',
    'src/assets/images/tutorial_barrier_calm_care_1798594959768.jpg',
    'src/assets/images/tutorial_budget_chemistry_1798594961064.jpg',
    'src/assets/images/tutorial_dermatology_vigilance_1798594962972.jpg',
  ];

  for (const relPath of expectedFiles) {
    const absPath = path.resolve(process.cwd(), relPath);
    assert.ok(fs.existsSync(absPath), `Missing tutorial image at ${relPath}`);
  }
});

test('filterTutorialChapters and getTutorialNeighbors handle topic filtering, deep keyword search, and pagination', () => {
  for (const pillar of TUTORIAL_PILLARS) {
    const results = filterTutorialChapters(SKINCARE_TUTORIAL_PAGES, {
      pillar: pillar.id,
      searchQuery: '',
    });
    assert.ok(results.length >= 1, `Pillar ${pillar.id} should match at least one tutorial page`);
  }

  const bemotrizinolHits = filterTutorialChapters(SKINCARE_TUTORIAL_PAGES, {
    pillar: 'ALL',
    searchQuery: 'bemotrizinol',
  });
  assert.ok(bemotrizinolHits.some((c) => c.pageNumber === 5));
  assert.ok(bemotrizinolHits.some((c) => c.pageNumber === 7));

  const biglycanHits = filterTutorialChapters(SKINCARE_TUTORIAL_PAGES, {
    pillar: 'ALL',
    searchQuery: 'biglycan',
  });
  assert.equal(biglycanHits.length, 1);
  assert.equal(biglycanHits[0].pageNumber, 3);

  const ochronosisHits = filterTutorialChapters(SKINCARE_TUTORIAL_PAGES, {
    pillar: 'ALL',
    searchQuery: 'ochronosis',
  });
  assert.equal(ochronosisHits.length, 1);
  assert.equal(ochronosisHits[0].pageNumber, 7);

  const hutchinsonHits = filterTutorialChapters(SKINCARE_TUTORIAL_PAGES, {
    pillar: 'ALL',
    searchQuery: 'hutchinson',
  });
  assert.equal(hutchinsonHits.length, 1);
  assert.equal(hutchinsonHits[0].pageNumber, 7);

  const firstNav = getTutorialNeighbors(SKINCARE_TUTORIAL_PAGES, SKINCARE_TUTORIAL_PAGES[0].slug);
  assert.equal(firstNav.prev, null);
  assert.equal(firstNav.next?.pageNumber, 2);

  const sixthNav = getTutorialNeighbors(SKINCARE_TUTORIAL_PAGES, SKINCARE_TUTORIAL_PAGES[5].slug);
  assert.equal(sixthNav.prev?.pageNumber, 5);
  assert.equal(sixthNav.next?.pageNumber, 7);

  const lastNav = getTutorialNeighbors(SKINCARE_TUTORIAL_PAGES, SKINCARE_TUTORIAL_PAGES[6].slug);
  assert.equal(lastNav.prev?.pageNumber, 6);
  assert.equal(lastNav.next, null);
});
