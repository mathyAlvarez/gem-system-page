/**
 * Flatten nested locale JSON → gemLations format (`element.site`, max 2 nodes).
 * Export only — the docs app loads translations from the Gem-lations API at runtime.
 *
 * Writes:
 * - `locales-export/{lang}.json` (+ chunks) for upload/import
 * - `src/locales/key-map.json` (needed to inflate API maps into nested i18n)
 *
 * Usage: node scripts/flatten-locales.mjs
 */
import {
  readdirSync,
  readFileSync,
  writeFileSync,
  rmSync,
  mkdirSync,
} from "node:fs";
import { join, basename, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const localesDir = join(root, "src", "locales");
const exportDir = join(root, "locales-export");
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
const { flat: enFlat } = loadLang("en");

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

mkdirSync(exportDir, { recursive: true });

// Clear previous export chunks (keep folder)
for (const existing of readdirSync(exportDir).filter((f) => f.endsWith(".json"))) {
  rmSync(join(exportDir, existing));
}

// Also drop any leftover runtime chunks under src/locales (legacy)
for (const existing of readdirSync(localesDir).filter(
  (f) =>
    /^(es|en)(-\d+)?\.json$/.test(f) || f === "manifest.json",
)) {
  rmSync(join(localesDir, existing));
}

const manifest = { maxKeysPerFile: MAX_KEYS_PER_FILE, maxBytes: MAX_BYTES, langs: {} };

for (const [lang, flat] of [
  ["es", esFlat],
  ["en", enFlat],
]) {
  const { chunks, names } = chunkMap(flat, lang);
  names.forEach((name, i) => {
    const body = `${JSON.stringify(chunks[i], null, 2)}\n`;
    writeFileSync(join(exportDir, name), body);
    console.log(
      `wrote locales-export/${name} (${Object.keys(chunks[i]).length} keys, ${(Buffer.byteLength(body) / 1024 / 1024).toFixed(2)} MB)`,
    );
  });
  manifest.langs[lang] = names;
}

writeFileSync(join(exportDir, "manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`);
writeFileSync(join(localesDir, "key-map.json"), `${JSON.stringify(keyMap, null, 2)}\n`);

const namespaceList = [
  ...new Set(Object.keys(keyMap).map((ref) => ref.slice(0, ref.indexOf(":")))),
].sort((a, b) => a.localeCompare(b));
writeFileSync(join(localesDir, "namespaces.json"), `${JSON.stringify(namespaceList, null, 2)}\n`);

const inflated = inflate(esFlat, keyMap);
console.log(
  `ok: ${Object.keys(esFlat).length} flat keys, ${Object.keys(inflated).length} namespaces`,
);
console.log(`export: ${exportDir}`);
console.log(`manifest langs:`, manifest.langs);
console.log("runtime: API + localStorage cache (no bundled translation JSON)");

await import("./generate-locale-types.mjs");
