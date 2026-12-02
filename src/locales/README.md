# Locales

## Runtime (gemLations flat)

La app carga mapas **flat** (`element.site`, máx. 2 nodos), compatibles con Gem-lations:

| Archivo | Rol |
| --- | --- |
| `es.json`, `es-1.json`, … | Chunks ES (≤ 2000 keys / ≤ 2 MB c/u) |
| `en.json`, `en-1.json`, … | Chunks EN |
| `manifest.json` | Lista de chunks por idioma |
| `key-map.json` | `namespace:old.path` → `{ flat, kind }` para inflar el árbol nested |

`inflateFlat` reconstruye los namespaces nested que ya usa `useTranslation("button")` + `t("header.title")`.

Para hidratar desde la API de Gem-lations:

```ts
import { applyFlatTranslations } from "./locales";

await applyFlatTranslations("es", flatMapFromApi);
```

## Authoring

Seguí editando los JSON nested en `es/` y `en/` (un archivo por página/componente). Después regenerá los flat:

```bash
npm run locales:flatten
```

Arrays se serializan como string JSON en el flat (`kind: "json"`) y se parsean al inflar.
