import { useCallback, useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import i18n, { applyFlatTranslations } from "../locales/index.ts";
import {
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

function pickPreferredLocale(
  languages: ProjectLanguage[],
  preferred: string | null,
) {
  if (preferred && languages.some((item) => item.language === preferred)) {
    return preferred;
  }
  const fromEnv = translationsDefaultLocale();
  return (
    languages.find((item) => item.language === fromEnv)?.language ??
    languages.find((item) => item.is_default)?.language ??
    languages[0]?.language ??
    null
  );
}

export function useProjectLanguagesQuery(enabled: boolean) {
  return useQuery({
    queryKey: translationsQueryKeys.languages(),
    queryFn: fetchProjectLanguages,
    enabled,
    staleTime: 5 * 60_000,
  });
}

export function useProjectTranslationsQuery(locale: string | null, enabled: boolean) {
  return useQuery({
    queryKey: translationsQueryKeys.map(locale ?? ""),
    queryFn: () => fetchProjectTranslations(locale!),
    enabled: Boolean(enabled && locale),
    staleTime: 5 * 60_000,
  });
}

/**
 * Hidrata i18n desde cache/API (mismo flujo que translate-page, con TanStack Query).
 * - Cache hit → aplica ya
 * - API OK → reemplaza recursos + actualiza localStorage
 * - Sin API key → solo cache (no hay traducciones bundleadas)
 */
export function useProjectTranslations() {
  const apiEnabled = hasTranslationsApiKey();
  const initial = useMemo(() => readInitialTranslationsCache(), []);

  const [locale, setLocaleState] = useState<string | null>(
    () =>
      initial.locale ||
      i18n.resolvedLanguage ||
      translationsDefaultLocale(),
  );
  const [translations, setTranslations] = useState<TranslationMapFlat | null>(
    () => initial.translations,
  );

  const languagesQuery = useProjectLanguagesQuery(apiEnabled);
  const translationsQuery = useProjectTranslationsQuery(locale, apiEnabled);

  const languages = languagesQuery.data ?? initial.languages ?? [];

  // Apply cached map on first paint (offline / before network).
  useEffect(() => {
    if (!initial.translations || !initial.locale) return;
    void applyFlatTranslations(initial.locale, initial.translations);
  }, [initial.locale, initial.translations]);

  // Prefer API languages → pick locale once.
  useEffect(() => {
    if (!languagesQuery.data?.length) return;
    writeCachedLanguages(languagesQuery.data);
    const next = pickPreferredLocale(
      languagesQuery.data,
      readCachedLocale() ?? locale,
    );
    if (next && next !== locale) {
      setLocaleState(next);
      writeCachedLocale(next);
    }
  }, [languagesQuery.data, locale]);

  // Cache → i18n while the query loads.
  useEffect(() => {
    if (!locale) return;
    const cached = readCachedTranslations(locale);
    if (!cached) return;
    void applyFlatTranslations(locale, cached);
    setTranslations(cached);
  }, [locale]);

  // API map → i18n + cache.
  useEffect(() => {
    if (!translationsQuery.data || !locale) return;
    void applyFlatTranslations(locale, translationsQuery.data);
    writeCachedTranslations(locale, translationsQuery.data);
    writeCachedLocale(locale);
    setTranslations(translationsQuery.data);
  }, [translationsQuery.data, locale]);

  const setLocale = useCallback((next: string) => {
    const value = next.trim();
    if (!value) return;
    setLocaleState(value);
    writeCachedLocale(value);
    void i18n.changeLanguage(value);
  }, []);

  return {
    languages,
    locale,
    translations,
    loadingLanguages: apiEnabled && languagesQuery.isLoading,
    loadingTranslations:
      apiEnabled && Boolean(locale) && translationsQuery.isFetching,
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
