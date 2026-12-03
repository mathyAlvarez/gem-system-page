import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import i18n, { applyFlatTranslations } from "../locales/index.ts";
import {
  matchBrowserLocale,
  readCachedLocale,
  readCachedTranslations,
  readInitialTranslationsCache,
  writeCachedLanguages,
  writeCachedLocale,
  writeCachedTranslations,
} from "../lib/translationsCache.ts";
import {
  fetchProjectLanguages,
  fetchProjectTranslations,
  hasTranslationsApiKey,
  translationsDefaultLocale,
  translationsQueryKeys,
  type ProjectLanguage,
  type TranslationMapFlat,
} from "../services/translations.ts";

/** Fresh localStorage cache → skip re-downloading ~1.6MB on every dev reload. */
const TRANSLATIONS_STALE_MS = 30 * 60_000;

function pickPreferredLocale(
  languages: ProjectLanguage[],
  preferred: string | null,
) {
  if (preferred && languages.some((item) => item.language === preferred)) {
    return preferred;
  }
  const fromBrowser = matchBrowserLocale(languages.map((item) => item.language));
  if (fromBrowser) return fromBrowser;
  const fromEnv = translationsDefaultLocale();
  return (
    languages.find((item) => item.language === fromEnv)?.language ??
    languages.find((item) => item.is_default)?.language ??
    languages[0]?.language ??
    null
  );
}

export function useProjectLanguagesQuery(
  enabled: boolean,
  initialData?: ProjectLanguage[],
) {
  return useQuery({
    queryKey: translationsQueryKeys.languages(),
    queryFn: fetchProjectLanguages,
    enabled,
    staleTime: TRANSLATIONS_STALE_MS,
    initialData,
    initialDataUpdatedAt: initialData?.length ? Date.now() : undefined,
  });
}

export function useProjectTranslationsQuery(
  locale: string | null,
  enabled: boolean,
  initialData?: TranslationMapFlat | null,
) {
  return useQuery({
    queryKey: translationsQueryKeys.map(locale ?? ""),
    queryFn: () => fetchProjectTranslations(locale!),
    enabled: Boolean(enabled && locale),
    staleTime: TRANSLATIONS_STALE_MS,
    initialData: initialData ?? undefined,
    initialDataUpdatedAt: initialData ? Date.now() : undefined,
  });
}

export function useProjectTranslations() {
  const apiEnabled = hasTranslationsApiKey();
  const initial = useMemo(() => readInitialTranslationsCache(), []);

  const [locale, setLocaleState] = useState<string | null>(
    () => initial.locale || i18n.resolvedLanguage || translationsDefaultLocale(),
  );
  const [translations, setTranslations] = useState<TranslationMapFlat | null>(
    () => initial.translations,
  );

  // Only seed RQ with a map that belongs to the active locale (never cross-locale).
  const cachedForLocale = locale ? readCachedTranslations(locale) : null;
  const initialMapForLocale =
    cachedForLocale ??
    (locale && locale === initial.locale ? initial.translations : null);

  const languagesQuery = useProjectLanguagesQuery(
    apiEnabled,
    initial.languages ?? undefined,
  );

  // Wait for languages (or cache) before fetching the map: avoids es→en double fetch.
  const languagesSettled =
    !apiEnabled ||
    languagesQuery.isFetched ||
    Boolean(initial.languages?.length);

  const translationsQuery = useProjectTranslationsQuery(
    locale,
    apiEnabled && languagesSettled,
    initialMapForLocale,
  );

  const languages = languagesQuery.data ?? initial.languages ?? [];
  const appliedRef = useRef<{ locale: string; map: TranslationMapFlat } | null>(
    null,
  );

  useEffect(() => {
    if (!languagesQuery.data?.length) return;
    writeCachedLanguages(languagesQuery.data);
    const next = pickPreferredLocale(languagesQuery.data, readCachedLocale());
    if (!next) return;
    if (next !== locale) setLocaleState(next);
    if (!readCachedLocale()) writeCachedLocale(next);
  }, [languagesQuery.data, locale]);

  useEffect(() => {
    const map = translationsQuery.data;
    if (!locale || !map) return;
    // Identity check: same key-count across locales used to skip the real fetch.
    if (
      appliedRef.current?.locale === locale &&
      appliedRef.current?.map === map
    ) {
      return;
    }
    appliedRef.current = { locale, map };

    void applyFlatTranslations(locale, map).then(() => {
      writeCachedTranslations(locale, map);
      writeCachedLocale(locale);
      setTranslations(map);
    });
  }, [translationsQuery.data, locale]);

  const setLocale = useCallback((next: string) => {
    const value = next.trim();
    if (!value) return;
    setLocaleState(value);
    writeCachedLocale(value);
    // changeLanguage runs in applyFlatTranslations once that locale's map is ready.
  }, []);

  return {
    languages,
    locale,
    translations,
    loadingLanguages: apiEnabled && languagesQuery.isLoading && !languages.length,
    loadingTranslations:
      apiEnabled &&
      Boolean(locale) &&
      translationsQuery.isFetching &&
      !translations,
    error:
      (languagesQuery.error instanceof Error
        ? languagesQuery.error.message
        : null) ??
      (translationsQuery.error instanceof Error
        ? translationsQuery.error.message
        : null),
    setLocale,
    apiEnabled,
  };
}
