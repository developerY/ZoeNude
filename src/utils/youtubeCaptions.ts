export interface YouTubeTranslationLanguage {
  languageCode: string;
  languageName?: string;
}

export interface YouTubeCaptionTrack {
  languageCode?: string;
  languageName?: string;
  displayName?: string;
  name?: string;
  vss_id?: string;
  kind?: string;
  is_translateable?: boolean;
  translationLanguage?: YouTubeTranslationLanguage;
  [key: string]: unknown;
}

const DEFAULT_ENGLISH_TRANSLATION: YouTubeTranslationLanguage = {
  languageCode: 'en',
  languageName: 'English',
};

export function isEnglishLanguageCode(code?: string | null): boolean {
  if (!code || typeof code !== 'string') {
    return false;
  }
  const normalized = code.trim().toLowerCase();
  return normalized === 'en' || normalized.startsWith('en-') || normalized.startsWith('en_');
}

export function isTrackAlreadyEnglish(track?: YouTubeCaptionTrack | null): boolean {
  if (!track || typeof track !== 'object') {
    return false;
  }
  return (
    isEnglishLanguageCode(track.languageCode) ||
    isEnglishLanguageCode(track.translationLanguage?.languageCode)
  );
}

export function findEnglishTranslationLanguage(
  translationLanguages?: YouTubeTranslationLanguage[] | null
): YouTubeTranslationLanguage {
  if (!Array.isArray(translationLanguages) || translationLanguages.length === 0) {
    return DEFAULT_ENGLISH_TRANSLATION;
  }

  const exactMatch = translationLanguages.find(
    (lang) => lang?.languageCode?.trim().toLowerCase() === 'en'
  );
  if (exactMatch) {
    return exactMatch;
  }

  const regionalMatch = translationLanguages.find((lang) =>
    isEnglishLanguageCode(lang?.languageCode)
  );
  if (regionalMatch) {
    return regionalMatch;
  }

  return DEFAULT_ENGLISH_TRANSLATION;
}

export function resolveCaptionModules(availableModules?: string[] | null): string[] {
  if (!Array.isArray(availableModules) || availableModules.length === 0) {
    return ['captions'];
  }

  const matched = availableModules.filter((mod) => mod === 'captions' || mod === 'cc');
  return matched.length > 0 ? matched : ['captions'];
}

export function selectEnglishCaptionTrack(
  tracklist?: YouTubeCaptionTrack[] | null,
  translationLanguages?: YouTubeTranslationLanguage[] | null,
  currentTrack?: YouTubeCaptionTrack | null
): YouTubeCaptionTrack {
  const englishTranslation = findEnglishTranslationLanguage(translationLanguages);
  const tracks = Array.isArray(tracklist)
    ? tracklist.filter((track): track is YouTubeCaptionTrack => Boolean(track && track.languageCode))
    : [];

  if (tracks.length > 0) {
    // 1. Prefer a creator-uploaded (non-ASR) English track when available.
    const manualEnglish = tracks.find(
      (track) => isEnglishLanguageCode(track.languageCode) && track.kind !== 'asr'
    );
    if (manualEnglish) {
      return manualEnglish;
    }

    // 2. Next, use an auto-generated English track if available.
    const autoEnglish = tracks.find((track) => isEnglishLanguageCode(track.languageCode));
    if (autoEnglish) {
      return autoEnglish;
    }

    // 3. Otherwise auto-translate the best available source track into English.
    const manualTranslatable = tracks.find(
      (track) => track.kind !== 'asr' && track.is_translateable !== false
    );
    const anyTranslatable = tracks.find((track) => track.is_translateable !== false);
    const matchingCurrent = currentTrack?.languageCode
      ? tracks.find((track) => track.languageCode === currentTrack.languageCode)
      : undefined;

    const sourceTrack = manualTranslatable ?? anyTranslatable ?? matchingCurrent ?? tracks[0];
    return {
      ...sourceTrack,
      translationLanguage: englishTranslation,
    };
  }

  // Fallback when tracklist hasn't populated yet, but currentTrack is known.
  if (currentTrack?.languageCode) {
    if (isEnglishLanguageCode(currentTrack.languageCode)) {
      return currentTrack;
    }
    return {
      ...currentTrack,
      translationLanguage: englishTranslation,
    };
  }

  // Initial fallback request before YouTube exposes track metadata.
  return {
    languageCode: 'en',
    translationLanguage: englishTranslation,
  };
}
