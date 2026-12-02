/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_GEMFFECTS_PAGE: string;
  readonly VITE_GEMSITIONS_PAGE: string;
  /** Public Gem-lations i18n base (`…/api/v1/i18n`). */
  readonly VITE_TRANSLATIONS_API_URL_BASE?: string;
  /** API key for the docs project (preferred). */
  readonly VITE_TRANSLATE_API_KEY?: string;
  /** Alias used by translate-page. */
  readonly VITE_TRANSLATIONS_APIKEY?: string;
  readonly VITE_TRANSLATIONS_DEFAULT_LOCALE?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
