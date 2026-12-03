import {
  translationsDefaultLocale,
  type ProjectLanguage,
  type TranslationMapFlat,
} from "../services/translations.ts";

const LOCALE_KEY = "gem-docs-translations-locale";
const LANGUAGES_KEY = "gem-docs-translations-languages";

const translationsKey = (locale: string) => `gem-docs-translations-map_v2_${locale}`;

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

export function detectBrowserLocales(): string[] {
  if (typeof navigator === "undefined") return [];
  const raw = [...(navigator.languages ?? []), navigator.language].filter(Boolean);
  const out: string[] = [];
  for (const tag of raw) {
    const full = String(tag).trim().toLowerCase();
    if (!full) continue;
    const base = full.split("-")[0] ?? "";
    if (!out.includes(full)) out.push(full);
    if (base && !out.includes(base)) out.push(base);
  }
  return out;
}

export function detectBrowserLocaleCode(): string | null {
  return (
    detectBrowserLocales().find((code) => !code.includes("-")) ?? detectBrowserLocales()[0] ?? null
  );
}

export function matchBrowserLocale(available: string[]): string | null {
  if (!available.length) return null;
  const lower = new Map(available.map((code) => [code.toLowerCase(), code]));
  for (const code of detectBrowserLocales()) {
    const hit = lower.get(code);
    if (hit) return hit;
  }
  return null;
}

/** Snapshot for first paint before React Query resolves. */
export function readInitialTranslationsCache() {
  const storedLocale = readCachedLocale();
  const locale = storedLocale || detectBrowserLocaleCode() || translationsDefaultLocale();
  return {
    locale,
    translations: readCachedTranslations(locale),
    languages: readCachedLanguages(),
  };
}
