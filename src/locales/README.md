# Locales

## Runtime

Las traducciones **no se bundlean**. La app las pide al API público de Gem-lations
(`VITE_TRANSLATIONS_API_URL_BASE` + `VITE_TRANSLATE_API_KEY`) y las cachea en
`localStorage` (mismo flujo que translate-page).

| Archivo | Rol |
| --- | --- |
| `namespaces.json` | Lista chica de ns (boot sin bajar el key-map) |
| `key-map.json` | `namespace:old.path` → `{ flat, kind }`; se carga lazy al aplicar el flat del API |
| `es/`, `en/` | Authoring nested (fuente para export / tipado) |

Hidratación:

```ts
import { applyFlatTranslations } from "./locales";

await applyFlatTranslations("es", flatMapFromApi);
```

## Export a Gem-lations

Seguí editando los JSON nested en `es/` y `en/`. Después:

```bash
npm run locales:flatten
```

Eso escribe chunks en `locales-export/` (≤ 2000 keys / ≤ 2 MB) listos para importar,
y regenera `key-map.json` + `resources.types.ts`.

Arrays se serializan como string JSON en el flat (`kind: "json"`) y se parsean al inflar.
