import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { ALL_SHADES } from '../data/cosmeticsData';
import {
  SKIN_CONCERN_GUIDES,
  STUDIO_PRACTICAL_BENEFITS,
} from '../data/studioGuidanceData';

test('All Complexion Studio skin-concern guides reference valid ZoeNude shades and contain no fabricated people', () => {
  assert.equal(SKIN_CONCERN_GUIDES.length, 4);

  const forbiddenNames = [
    'Chloe V.',
    'Elena R.',
    'Amara K.',
    'Sylvia M.',
    'Elena Rostova',
    'Soraia Sterling',
    'Camille Chen',
  ];

  const validShadeCodes = new Set(ALL_SHADES.map((s) => s.code));

  for (const guide of SKIN_CONCERN_GUIDES) {
    assert.ok(
      validShadeCodes.has(guide.shadeCode),
      `Shade code ${guide.shadeCode} for ${guide.id} must exist in ALL_SHADES`
    );
    assert.ok(guide.howProductHelps.length > 40);
    assert.ok(guide.challenge.length > 30);
    assert.ok(guide.routine.length >= 3);
    assert.ok(guide.imageAlt.length > 20);

    const combinedText = JSON.stringify(guide);
    for (const fakeName of forbiddenNames) {
      assert.ok(
        !combinedText.includes(fakeName),
        `Guide ${guide.id} must not contain fabricated client name ${fakeName}`
      );
    }
    assert.ok(
      !combinedText.includes('unsplash.com'),
      `Guide ${guide.id} must not use external Unsplash stock photos`
    );
  }
});

test('All studio guide image assets exist on disk as local generated photographs', () => {
  const expectedFiles = [
    'src/assets/images/studio_redness_calm_1798334385685.jpg',
    'src/assets/images/studio_hyperpigmentation_veil_1798334387043.jpg',
    'src/assets/images/studio_deep_radiance_1798334389218.jpg',
    'src/assets/images/studio_mature_hydration_1798334387446.jpg',
  ];

  for (const relPath of expectedFiles) {
    const absPath = path.resolve(process.cwd(), relPath);
    assert.ok(fs.existsSync(absPath), `Expected generated image at ${relPath}`);
  }
});

test('Studio practical benefits replace fabricated testimonials cleanly', () => {
  assert.equal(STUDIO_PRACTICAL_BENEFITS.length, 3);
  for (const item of STUDIO_PRACTICAL_BENEFITS) {
    assert.ok(item.title.length > 10);
    assert.ok(item.description.length > 40);
    assert.ok(item.productFocus.length > 5);
  }
});
