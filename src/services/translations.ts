/**
 * Public Gem-lations i18n API (same contract as translate-page).
 * Runs entirely in the browser — no local backend.
 */

export type TranslationMapFlat = Record<string, string>;

export type ProjectLanguage = {
  id: number;
  language_id: number;
  language: string;
  description: string;
  description_en: string;
  is_default: boolean;
  translations_count: number;
  total_keys: number;
  created_at?: string | null;
};

type PublicBaseResponse = {
  response_code: number;
  success: boolean;
  message?: string | null;
  data?: unknown;
  meta?: Record<string, unknown> | null;
  timestamp: string;
};

export function translationsBaseUrl() {
  const raw = import.meta.env.VITE_TRANSLATIONS_API_URL_BASE;
  if (!raw?.trim()) {
    throw new Error("Falta VITE_TRANSLATIONS_API_URL_BASE");
  }
  const base = String(raw).trim().replace(/\/$/, "");
  // Relative base is only valid with the Vite proxy in local.
  if (!import.meta.env.DEV && base.startsWith("/")) {
    throw new Error(
      "VITE_TRANSLATIONS_API_URL_BASE must be an absolute URL in production",
    );
  }
  return base;
}

export function translationsApiKey() {
  return String(
    import.meta.env.VITE_TRANSLATE_API_KEY ??
      import.meta.env.VITE_TRANSLATIONS_APIKEY ??
      "",
  ).trim();
}

export function translationsDefaultLocale() {
  const raw = import.meta.env.VITE_TRANSLATIONS_DEFAULT_LOCALE ?? "es";
  return String(raw).trim() || "es";
}

export function hasTranslationsApiKey() {
  return Boolean(translationsApiKey());
}

function isPublicBaseResponse(body: unknown): body is PublicBaseResponse {
  return (
    typeof body === "object" &&
    body !== null &&
    "success" in body &&
    "response_code" in body &&
    "timestamp" in body
  );
}

async function publicI18nFetch<T>(path: string): Promise<{
  data: T;
  meta: Record<string, unknown> | null;
  message: string | null;
}> {
  const apiKey = translationsApiKey();
  if (!apiKey) {
    throw new Error("Falta VITE_TRANSLATE_API_KEY");
  }

  const url = `${translationsBaseUrl()}${path.startsWith("/") ? path : `/${path}`}`;
  const res = await fetch(url, {
    method: "GET",
    headers: {
      Accept: "application/json",
      "X-API-Key": apiKey,
    },
  });

  const text = await res.text();
  let body: unknown = null;
  if (text) {
    try {
      body = JSON.parse(text);
    } catch {
      body = text;
    }
  }

  if (!isPublicBaseResponse(body)) {
    const rawDetail =
      body && typeof body === "object" && body !== null && "detail" in body
        ? (body as { detail: unknown }).detail
        : null;
    const detail =
      typeof rawDetail === "string"
        ? rawDetail
        : rawDetail != null
          ? JSON.stringify(rawDetail)
          : text || res.statusText;
    throw new Error(
      typeof rawDetail === "string"
        ? detail
        : `GET ${url} → ${res.status}: ${detail}`,
    );
  }

  if (!body.success || body.response_code >= 400) {
    throw new Error(body.message ?? `GET ${url} → ${body.response_code || res.status}`);
  }

  return {
    data: body.data as T,
    meta: body.meta ?? null,
    message: body.message ?? null,
  };
}

/** Languages for the project bound to the API key. */
export async function fetchProjectLanguages(): Promise<ProjectLanguage[]> {
  const { data } = await publicI18nFetch<ProjectLanguage[]>("/languages");
  return Array.isArray(data) ? data : [];
}

/** Flat translations (`element.site`) for the locale. */
export async function fetchProjectTranslations(lang: string): Promise<TranslationMapFlat> {
  const locale = lang.trim();
  if (!locale) throw new Error("locale vacío");
  const { data } = await publicI18nFetch<TranslationMapFlat>(
    `/${encodeURIComponent(locale)}`,
  );
  if (!data || typeof data !== "object" || Array.isArray(data)) return {};
  return data;
}

export const translationsQueryKeys = {
  all: ["translations"] as const,
  languages: () => [...translationsQueryKeys.all, "languages"] as const,
  map: (locale: string) => [...translationsQueryKeys.all, "map", locale] as const,
};
