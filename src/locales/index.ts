import i18n from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";
import namespaces from "./namespaces.json";
import { translationsDefaultLocale } from "../services/translations.ts";
import { inflateFlat, type FlatMap, type KeyMap } from "./inflate.ts";

export const supportedLanguages = ["es", "en"] as const;
export type SupportedLanguage = (typeof supportedLanguages)[number];

export const defaultNS = "common";

const nsList = namespaces as string[];

let keyMapCache: KeyMap | null = null;
let keyMapLoading: Promise<KeyMap> | null = null;

/** Lazy-load key-map (~2MB) so it does not block first paint. */
export function loadKeyMap(): Promise<KeyMap> {
  if (keyMapCache) return Promise.resolve(keyMapCache);
  if (!keyMapLoading) {
    keyMapLoading = import("./key-map.json").then((mod) => {
      keyMapCache = mod.default as KeyMap;
      return keyMapCache;
    });
  }
  return keyMapLoading;
}

// Prefetch on idle so inflate is warm when translations arrive.
const schedule =
  typeof window !== "undefined" && "requestIdleCallback" in window
    ? (cb: () => void) => window.requestIdleCallback(cb)
    : (cb: () => void) => setTimeout(cb, 1);
schedule(() => {
  void loadKeyMap();
});

function ensureSupportedLocale(locale: string) {
  const current = i18n.options.supportedLngs;
  if (!Array.isArray(current) || current.includes(locale)) return;
  i18n.options.supportedLngs = [
    ...current.filter((lng) => lng !== "cimode"),
    locale,
    "cimode",
  ];
}

const bootLocale = translationsDefaultLocale();

void i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {},
    lng: bootLocale,
    ns: nsList,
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
 * Apply a Gem-lations flat map (`GET /i18n/{lang}`) to the active locale.
 * Inflates into the nested shape pages already use (`useTranslation(ns)` + `t("a.b")`).
 */
export async function applyFlatTranslations(locale: string, flat: FlatMap) {
  ensureSupportedLocale(locale);
  const keyMap = await loadKeyMap();
  const nested = inflateFlat(flat, keyMap);
  for (const [ns, bundle] of Object.entries(nested)) {
    // Deep overwrite; skip removeResourceBundle (expensive with ~120 namespaces).
    i18n.addResourceBundle(locale, ns, bundle, true, true);
  }
  return i18n.changeLanguage(locale);
}
