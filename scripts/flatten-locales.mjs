/**
 * Flatten nested locale JSON → gemLations format (`element.site`, max 2 nodes).
 * Arrays / non-string leaves are stored as JSON strings.
 * Writes chunked files ≤ 2MB: es.json, es-1.json, …
 * Also writes key-map.json to inflate back for the current nested i18n API.
 *
 * Usage: node scripts/flatten-locales.mjs
 */
import {
  readdirSync,
  readFileSync,
  writeFileSync,
  mkdirSync,
  rmSync,
  existsSync,
} from "node:fs";
import { join, basename, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const localesDir = join(root, "src", "locales");
const outDir = localesDir; // es.json / en.json live next to index.ts
const nestedBackupHint = "es/ and en/ remain as source until you delete them";
/** Gem-lations import cap. */
const MAX_KEYS_PER_FILE = 2000;
const MAX_BYTES = 2 * 1024 * 1024;

function toCamel(segment) {
  return String(segment).replace(/[-_]([a-zA-Z0-9])/g, (_, c) => c.toUpperCase());
}

function pathToSite(segments) {
  if (segments.length === 0) return "value";
  return segments
    .map((seg, i) => {
      const camel = toCamel(seg);
      if (i === 0) return camel;
      return camel.charAt(0).toUpperCase() + camel.slice(1);
    })
    .join("");
}

/** Overrides when kebab → camel would not match the existing i18n namespace. */
const NS_OVERRIDES = {
  "tilt-3d": "tilt3D",
};

function fileToNs(fileName) {
  const base = basename(fileName, ".json");
  if (NS_OVERRIDES[base]) return NS_OVERRIDES[base];
  return base.replace(/-([a-zA-Z0-9])/g, (_, c) => c.toUpperCase());
}

/**
 * @returns {{ flat: Record<string, string>, keyMap: Record<string, { flat: string, kind: "string" | "json" }> }}
 */
function flattenFile(ns, json) {
  const flat = {};
  const keyMap = {};

  const walk = (value, path) => {
    if (value !== null && typeof value === "object") {
      if (Array.isArray(value)) {
        const site = pathToSite(path);
        const key = `${ns}.${site}`;
        if (key in flat) throw new Error(`Duplicate flat key: ${key}`);
        flat[key] = JSON.stringify(value);
        keyMap[`${ns}:${path.join(".")}`] = { flat: key, kind: "json" };
        return;
      }
      for (const [k, v] of Object.entries(value)) walk(v, [...path, k]);
      return;
    }
    if (typeof value !== "string" && typeof value !== "number" && typeof value !== "boolean") {
      throw new Error(`Unsupported leaf at ${ns}.${path.join(".")}: ${typeof value}`);
    }
    const site = pathToSite(path);
    const key = `${ns}.${site}`;
    if (key in flat) throw new Error(`Duplicate flat key: ${key}`);
    flat[key] = String(value);
    keyMap[`${ns}:${path.join(".")}`] = { flat: key, kind: "string" };
  };

  walk(json, []);
  return { flat, keyMap };
}

function loadLang(lang) {
  const dir = join(localesDir, lang);
  const flat = {};
  const keyMap = {};
  for (const file of readdirSync(dir).filter((f) => f.endsWith(".json"))) {
    const ns = fileToNs(file);
    const json = JSON.parse(readFileSync(join(dir, file), "utf8"));
    const result = flattenFile(ns, json);
    for (const [k, v] of Object.entries(result.flat)) {
      if (k in flat) throw new Error(`Duplicate across files: ${k}`);
      flat[k] = v;
    }
    Object.assign(keyMap, result.keyMap);
  }
  return { flat, keyMap };
}

function chunkMap(flat, lang) {
  const keys = Object.keys(flat).sort((a, b) => a.localeCompare(b, "en"));
  const chunks = [];
  let current = {};
  let size = 2;
  let count = 0;

  const push = () => {
    if (Object.keys(current).length === 0) return;
    chunks.push(current);
    current = {};
    size = 2;
    count = 0;
  };

  for (const key of keys) {
    const entry = `${JSON.stringify(key)}:${JSON.stringify(flat[key])},`;
    const entrySize = Buffer.byteLength(entry, "utf8");
    const wouldExceedKeys = count >= MAX_KEYS_PER_FILE;
    const wouldExceedBytes = size + entrySize > MAX_BYTES;
    if ((wouldExceedKeys || wouldExceedBytes) && count > 0) push();
    current[key] = flat[key];
    size += entrySize;
    count += 1;
  }
  push();

  const names = chunks.map((_, i) => (i === 0 ? `${lang}.json` : `${lang}-${i}.json`));
  return { chunks, names };
}

function setPath(target, path, value) {
  let cursor = target;
  for (let i = 0; i < path.length - 1; i++) {
    const seg = path[i];
    if (!(seg in cursor) || typeof cursor[seg] !== "object" || cursor[seg] === null) {
      cursor[seg] = {};
    }
    cursor = cursor[seg];
  }
  cursor[path[path.length - 1]] = value;
}

/** Inflate flat + keyMap → nested resources by namespace (for i18next). */
function inflate(flat, keyMap) {
  const resources = {};
  for (const [ref, meta] of Object.entries(keyMap)) {
    const colon = ref.indexOf(":");
    const ns = ref.slice(0, colon);
    const path = ref.slice(colon + 1).split(".");
    const raw = flat[meta.flat];
    if (raw === undefined) continue;
    const value = meta.kind === "json" ? JSON.parse(raw) : raw;
    if (!resources[ns]) resources[ns] = {};
    setPath(resources[ns], path, value);
  }
  return resources;
}

const { flat: esFlat, keyMap: esKeyMap } = loadLang("es");
const { flat: enFlat, keyMap: enKeyMap } = loadLang("en");

// key-map is structural; es defines the canonical map
const keyMap = esKeyMap;
const missingInEn = Object.keys(esFlat).filter((k) => !(k in enFlat));
const missingInEs = Object.keys(enFlat).filter((k) => !(k in esFlat));
if (missingInEn.length || missingInEs.length) {
  console.error("Key mismatch between es/en", {
    missingInEn: missingInEn.slice(0, 20),
    missingInEs: missingInEs.slice(0, 20),
    missingInEnCount: missingInEn.length,
    missingInEsCount: missingInEs.length,
  });
  process.exit(1);
}

const manifest = { maxKeysPerFile: MAX_KEYS_PER_FILE, maxBytes: MAX_BYTES, langs: {} };

for (const [lang, flat] of [
  ["es", esFlat],
  ["en", enFlat],
]) {
  const { chunks, names } = chunkMap(flat, lang);
  // Drop previous chunks for this lang (es.json, es-1.json, …)
  for (const existing of readdirSync(localesDir).filter(
    (f) => f === `${lang}.json` || new RegExp(`^${lang}-\\d+\\.json$`).test(f),
  )) {
    rmSync(join(localesDir, existing));
  }
  names.forEach((name, i) => {
    const body = `${JSON.stringify(chunks[i], null, 2)}\n`;
    writeFileSync(join(localesDir, name), body);
    console.log(
      `wrote ${name} (${Object.keys(chunks[i]).length} keys, ${(Buffer.byteLength(body) / 1024 / 1024).toFixed(2)} MB)`,
    );
  });
  manifest.langs[lang] = names;
}

writeFileSync(join(localesDir, "manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`);
writeFileSync(join(localesDir, "key-map.json"), `${JSON.stringify(keyMap, null, 2)}\n`);

// Sanity: inflate es and compare namespace count
const inflated = inflate(esFlat, keyMap);
console.log(
  `ok: ${Object.keys(esFlat).length} flat keys, ${Object.keys(inflated).length} namespaces`,
);
console.log(`manifest langs:`, manifest.langs);
console.log(`note: ${nestedBackupHint}`);

// Keep DocsResources in sync with nested authoring files.
await import("./generate-locale-types.mjs");
