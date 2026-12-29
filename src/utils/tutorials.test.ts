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

test('Complete Skincare Tutorial splits cleanly into 6 sequential pages with unique slugs and rich sections', () => {
  assert.equal(SKINCARE_TUTORIAL_PAGES.length, 6);
  assert.equal(TUTORIAL_SERIES_META.totalPages, 6);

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

test('All three clinical evidence tables are preserved intact across Pages 04, 05, and 06', () => {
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

  assert.ok(page4 && page5 && page6);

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
});

test('All 6 generated editorial photographs for Skincare Tutorials exist on disk', () => {
  const expectedFiles = [
    'src/assets/images/tutorial_exposome_light_1798584192327.jpg',
    'src/assets/images/tutorial_hydration_barrier_1798584193581.jpg',
    'src/assets/images/tutorial_workouts_longevity_1798584194221.jpg',
    'src/assets/images/tutorial_nutrition_ferments_1798584195310.jpg',
    'src/assets/images/tutorial_korean_sunscreen_actives_1798584195661.jpg',
    'src/assets/images/tutorial_devices_ritual_blueprint_1798584195089.jpg',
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

  const biglycanHits = filterTutorialChapters(SKINCARE_TUTORIAL_PAGES, {
    pillar: 'ALL',
    searchQuery: 'biglycan',
  });
  assert.equal(biglycanHits.length, 1);
  assert.equal(biglycanHits[0].pageNumber, 3);

  const firstNav = getTutorialNeighbors(SKINCARE_TUTORIAL_PAGES, SKINCARE_TUTORIAL_PAGES[0].slug);
  assert.equal(firstNav.prev, null);
  assert.equal(firstNav.next?.pageNumber, 2);

  const lastNav = getTutorialNeighbors(SKINCARE_TUTORIAL_PAGES, SKINCARE_TUTORIAL_PAGES[5].slug);
  assert.equal(lastNav.prev?.pageNumber, 5);
  assert.equal(lastNav.next, null);
});
