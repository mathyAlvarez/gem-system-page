import {
  translationsDefaultLocale,
  type ProjectLanguage,
  type TranslationMapFlat,
} from "../services/translations.ts";

const LOCALE_KEY = "gem-docs-translations-locale";
const LANGUAGES_KEY = "gem-docs-translations-languages";
const translationsKey = (locale: string) => `gem-docs-translations-map_${locale}`;

export function readCachedLocale(): string | null {
  try {
    return localStorage.getItem(LOCALE_KEY)?.trim() || null;
  } catch {
    return null;
  }
}

export function writeCachedLocale(locale: string) {
  try {
    localStorage.setItem(LOCALE_KEY, locale);
  } catch {
    /* ignore */
  }
}

export function readCachedLanguages(): ProjectLanguage[] | null {
  try {
    const raw = localStorage.getItem(LANGUAGES_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as ProjectLanguage[]) : null;
  } catch {
    return null;
  }
}

export function writeCachedLanguages(languages: ProjectLanguage[]) {
  try {
    localStorage.setItem(LANGUAGES_KEY, JSON.stringify(languages));
  } catch {
    /* ignore */
  }
}

export function readCachedTranslations(locale: string): TranslationMapFlat | null {
  try {
    const raw = localStorage.getItem(translationsKey(locale));
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return null;
    return parsed as TranslationMapFlat;
  } catch {
    return null;
  }
}

export function writeCachedTranslations(locale: string, map: TranslationMapFlat) {
  try {
    localStorage.setItem(translationsKey(locale), JSON.stringify(map));
  } catch {
    /* ignore */
  }
}

function readI18nDetectorLocale(): string | null {
  try {
    return localStorage.getItem("gem-docs-language")?.trim() || null;
  } catch {
    return null;
  }
}

/** Snapshot for first paint before React Query resolves. */
export function readInitialTranslationsCache() {
  const storedLocale =
    readCachedLocale() || readI18nDetectorLocale() || translationsDefaultLocale();
  return {
    locale: storedLocale,
    translations: readCachedTranslations(storedLocale),
    languages: readCachedLanguages(),
  };
}
