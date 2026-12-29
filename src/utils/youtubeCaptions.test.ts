import test from 'node:test';
import assert from 'node:assert/strict';
import {
  findEnglishTranslationLanguage,
  isEnglishLanguageCode,
  isTrackAlreadyEnglish,
  resolveCaptionModules,
  selectEnglishCaptionTrack,
} from './youtubeCaptions';

test('isEnglishLanguageCode recognizes standard and regional English codes', () => {
  assert.equal(isEnglishLanguageCode('en'), true);
  assert.equal(isEnglishLanguageCode('EN'), true);
  assert.equal(isEnglishLanguageCode('en-US'), true);
  assert.equal(isEnglishLanguageCode('en_GB'), true);
  assert.equal(isEnglishLanguageCode('fr'), false);
  assert.equal(isEnglishLanguageCode(''), false);
  assert.equal(isEnglishLanguageCode(undefined), false);
});

test('selectEnglishCaptionTrack auto-translates French ASR track to English when no English track exists', () => {
  const tracklist = [
    {
      languageCode: 'fr',
      languageName: 'French (auto-generated)',
      kind: 'asr',
      is_translateable: true,
      vss_id: 'a.fr',
    },
  ];
  const translationLanguages = [
    { languageCode: 'es', languageName: 'Spanish' },
    { languageCode: 'en', languageName: 'English' },
  ];

  const resolved = selectEnglishCaptionTrack(tracklist, translationLanguages);
  assert.equal(resolved.languageCode, 'fr');
  assert.equal(resolved.vss_id, 'a.fr');
  assert.deepEqual(resolved.translationLanguage, {
    languageCode: 'en',
    languageName: 'English',
  });
  assert.equal(isTrackAlreadyEnglish(resolved), true);
});

test('selectEnglishCaptionTrack prefers manual non-English source over ASR for English auto-translation', () => {
  const tracklist = [
    { languageCode: 'fr', kind: 'asr', is_translateable: true },
    { languageCode: 'fr', kind: 'standard', is_translateable: true, vss_id: '.fr' },
  ];

  const resolved = selectEnglishCaptionTrack(tracklist, [{ languageCode: 'en', languageName: 'English' }]);
  assert.equal(resolved.vss_id, '.fr');
  assert.equal(resolved.translationLanguage?.languageCode, 'en');
});

test('selectEnglishCaptionTrack selects native English track directly when available', () => {
  const tracklist = [
    { languageCode: 'fr', kind: 'standard', is_translateable: true },
    { languageCode: 'en', kind: 'asr', is_translateable: true },
    { languageCode: 'en-US', kind: 'standard', is_translateable: true },
  ];

  const resolved = selectEnglishCaptionTrack(tracklist, [{ languageCode: 'en', languageName: 'English' }]);
  assert.equal(resolved.languageCode, 'en-US');
  assert.equal(resolved.translationLanguage, undefined);
});

test('selectEnglishCaptionTrack attaches English auto-translation to active French track when tracklist is empty', () => {
  const currentTrack = { languageCode: 'fr', kind: 'asr' };
  const resolved = selectEnglishCaptionTrack([], [], currentTrack);

  assert.equal(resolved.languageCode, 'fr');
  assert.deepEqual(resolved.translationLanguage, {
    languageCode: 'en',
    languageName: 'English',
  });
});

test('isTrackAlreadyEnglish detects native English and auto-translated English tracks', () => {
  assert.equal(isTrackAlreadyEnglish({ languageCode: 'en' }), true);
  assert.equal(
    isTrackAlreadyEnglish({ languageCode: 'fr', translationLanguage: { languageCode: 'en' } }),
    true
  );
  assert.equal(isTrackAlreadyEnglish({ languageCode: 'fr' }), false);
  assert.equal(isTrackAlreadyEnglish({}), false);
});

test('findEnglishTranslationLanguage and resolveCaptionModules fall back safely', () => {
  assert.deepEqual(findEnglishTranslationLanguage([]), {
    languageCode: 'en',
    languageName: 'English',
  });
  assert.deepEqual(resolveCaptionModules(['captions', 'cc', 'other']), ['captions', 'cc']);
  assert.deepEqual(resolveCaptionModules([]), ['captions']);
});
