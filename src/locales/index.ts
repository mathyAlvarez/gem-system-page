import i18n from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";
import keyMap from "./key-map.json";
import manifest from "./manifest.json";
import { inflateFlat, mergeFlatChunks, type FlatMap, type KeyMap } from "./inflate.ts";
import type { DocsResources } from "./resources.types.ts";

/**
 * Flat gemLations chunks (`es.json`, `es-1.json`, … / `en.json`, …).
 * Regenerate with `npm run locales:flatten` (max 2000 keys / 2MB per file).
 */
const flatModules = {
  ...import.meta.glob<FlatMap>("./es.json", { eager: true, import: "default" }),
  ...import.meta.glob<FlatMap>("./en.json", { eager: true, import: "default" }),
  ...import.meta.glob<FlatMap>("./es-*.json", { eager: true, import: "default" }),
  ...import.meta.glob<FlatMap>("./en-*.json", { eager: true, import: "default" }),
};

function loadFlat(lang: "es" | "en"): FlatMap {
  const files = (manifest.langs as Record<string, string[]>)[lang] ?? [`${lang}.json`];
  const chunks = files.map((file) => {
    const mod = flatModules[`./${file}`];
    if (!mod) throw new Error(`Missing locale chunk: ${file}`);
    return mod;
  });
  return mergeFlatChunks(chunks);
}

const esNested = inflateFlat(loadFlat("es"), keyMap as KeyMap);
const enNested = inflateFlat(loadFlat("en"), keyMap as KeyMap);

export const supportedLanguages = ["es", "en"] as const;
export type SupportedLanguage = (typeof supportedLanguages)[number];

export const defaultNS = "common";

/** Nested resources rebuilt from flat gemLations maps (same shape as before). */
export const resources = {
  es: esNested as DocsResources,
  en: enNested as DocsResources,
};

void i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: resources as unknown as typeof resources,
    ns: Object.keys(esNested),
    defaultNS,
    fallbackLng: "es",
    supportedLngs: [...supportedLanguages],
    nonExplicitSupportedLngs: true,
    load: "languageOnly",
    interpolation: { escapeValue: false },
    detection: {
      order: ["localStorage", "navigator", "htmlTag"],
      lookupLocalStorage: "gem-docs-language",
      caches: ["localStorage"],
    },
  });

const syncHtmlLang = (language: string) => {
  document.documentElement.lang = language;
};

syncHtmlLang(i18n.resolvedLanguage ?? "es");
i18n.on("languageChanged", syncHtmlLang);

export default i18n;

function ensureSupportedLocale(locale: string) {
  const current = i18n.options.supportedLngs;
  if (!Array.isArray(current) || current.includes(locale)) return;
  i18n.options.supportedLngs = [
    ...current.filter((lng) => lng !== "cimode"),
    locale,
    "cimode",
  ];
}

/** Apply a flat gemLations map (e.g. from GET /i18n/{lang}) onto a locale. */
export function applyFlatTranslations(locale: string, flat: FlatMap) {
  ensureSupportedLocale(locale);
  const nested = inflateFlat(flat, keyMap as KeyMap);
  for (const [ns, bundle] of Object.entries(nested)) {
    i18n.addResourceBundle(locale, ns, bundle, true, true);
  }
  return i18n.changeLanguage(locale);
}
