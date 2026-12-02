import i18n, { type Resource, type ResourceLanguage } from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";
import keyMap from "./key-map.json";
import { readInitialTranslationsCache } from "../lib/translationsCache.ts";
import { translationsDefaultLocale } from "../services/translations.ts";
import { inflateFlat, type FlatMap, type KeyMap } from "./inflate.ts";

export const supportedLanguages = ["es", "en"] as const;
export type SupportedLanguage = (typeof supportedLanguages)[number];

export const defaultNS = "common";

const typedKeyMap = keyMap as KeyMap;

const namespaces = [
  ...new Set(Object.keys(typedKeyMap).map((ref) => ref.slice(0, ref.indexOf(":")))),
].sort((a, b) => a.localeCompare(b));

function ensureSupportedLocale(locale: string) {
  const current = i18n.options.supportedLngs;
  if (!Array.isArray(current) || current.includes(locale)) return;
  i18n.options.supportedLngs = [...current.filter((lng) => lng !== "cimode"), locale, "cimode"];
}

function nestedResourcesFromFlat(flat: FlatMap): ResourceLanguage {
  return inflateFlat(flat, typedKeyMap) as ResourceLanguage;
}

/** Fuente de verdad = API Gem-lations; localStorage evita flash en la 1ª pintura. */
const initialCache = readInitialTranslationsCache();
const bootLocale =
  (initialCache.translations ? initialCache.locale : null) || translationsDefaultLocale();
const bootResources: Resource = initialCache.translations
  ? { [bootLocale]: nestedResourcesFromFlat(initialCache.translations) }
  : {};

void i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: bootResources,
    lng: bootLocale,
    ns: namespaces,
    defaultNS,
    fallbackLng: false,
    supportedLngs: [...supportedLanguages],
    nonExplicitSupportedLngs: true,
    load: "languageOnly",
    returnEmptyString: false,
    returnNull: false,
    parseMissingKeyHandler: (key: string) => key,
    interpolation: { escapeValue: false },
    detection: {
      order: ["localStorage", "navigator", "htmlTag"],
      lookupLocalStorage: "gem-docs-language",
      caches: ["localStorage"],
      convertDetectedLanguage: (lng: string) => lng.split("-")[0] ?? lng,
    },
    react: { useSuspense: false },
  });

const syncHtmlLang = (language: string) => {
  document.documentElement.lang = language;
};

syncHtmlLang(i18n.resolvedLanguage ?? bootLocale);
i18n.on("languageChanged", syncHtmlLang);

export default i18n;

/**
 * Aplica un mapa flat de Gem-lations (`GET /i18n/{lang}`) al locale activo.
 * Infla al nested que usan las páginas (`useTranslation(ns)` + `t("a.b")`).
 */
export function applyFlatTranslations(locale: string, flat: FlatMap) {
  ensureSupportedLocale(locale);
  const nested = nestedResourcesFromFlat(flat);
  for (const ns of namespaces) {
    if (i18n.hasResourceBundle(locale, ns)) {
      i18n.removeResourceBundle(locale, ns);
    }
  }
  for (const [ns, bundle] of Object.entries(nested)) {
    i18n.addResourceBundle(locale, ns, bundle, true, true);
  }
  return i18n.changeLanguage(locale);
}
