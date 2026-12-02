/**
 * Rebuild nested i18n namespaces from gemLations flat maps (`element.site`).
 * Arrays were stored as JSON strings (kind: "json").
 */

export type FlatMap = Record<string, string>;

export type KeyMapEntry = { flat: string; kind: "string" | "json" };
export type KeyMap = Record<string, KeyMapEntry>;

function setPath(target: Record<string, unknown>, path: string[], value: unknown) {
  let cursor: Record<string, unknown> = target;
  for (let i = 0; i < path.length - 1; i++) {
    const seg = path[i];
    const next = cursor[seg];
    if (next === null || typeof next !== "object" || Array.isArray(next)) {
      cursor[seg] = {};
    }
    cursor = cursor[seg] as Record<string, unknown>;
  }
  cursor[path[path.length - 1]] = value;
}

/** Merge flat chunk files into one map. */
export function mergeFlatChunks(chunks: FlatMap[]): FlatMap {
  return Object.assign({}, ...chunks);
}

/**
 * Inflate flat gemLations keys into the nested `resources[lang][namespace]` shape
 * that the docs site already uses with `useTranslation(ns)`.
 */
export function inflateFlat(flat: FlatMap, keyMap: KeyMap): Record<string, unknown> {
  const resources: Record<string, unknown> = {};
  for (const [ref, meta] of Object.entries(keyMap)) {
    const colon = ref.indexOf(":");
    const ns = ref.slice(0, colon);
    const path = ref.slice(colon + 1).split(".");
    const raw = flat[meta.flat];
    if (raw === undefined) continue;
    const value = meta.kind === "json" ? (JSON.parse(raw) as unknown) : raw;
    if (!resources[ns]) resources[ns] = {};
    setPath(resources[ns] as Record<string, unknown>, path, value);
  }
  return resources;
}
