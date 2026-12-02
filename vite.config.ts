import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath, URL } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv, type ProxyOptions } from "vite";

/**
 * Dev-only: same-origin `/api/v1/i18n` → translate-back.
 * Strips `Origin` so local proxy calls do not hit API-key origin lockdown.
 */
function i18nProxy(target: string): ProxyOptions {
  return {
    target,
    changeOrigin: true,
    secure: true,
    configure: (proxy) => {
      proxy.on("proxyReq", (proxyReq) => {
        proxyReq.removeHeader("origin");
        proxyReq.removeHeader("Origin");
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const proxyTarget = (
    env.VITE_TRANSLATIONS_PROXY_TARGET ||
    env.VITE_TRANSLATIONS_API_URL_BASE?.replace(/\/api\/v1\/i18n\/?$/, "") ||
    "https://translate-back-production-472cef34.up.railway.app"
  ).replace(/\/$/, "");

  return {
    base: "/",
    plugins: [
      react(),
      tailwindcss(),
      {
        // Rolldown may emit __vite__mapDeps as "assets/..." (no leading slash).
        // On deep SPA routes that becomes /system/assets/... → HTML MIME error on CF Pages.
        name: "absolute-mapdeps-paths",
        apply: "build",
        closeBundle() {
          const dir = join(process.cwd(), "dist", "assets");
          for (const file of readdirSync(dir)) {
            if (!file.endsWith(".js")) continue;
            const path = join(dir, file);
            const code = readFileSync(path, "utf8");
            if (!code.includes('"assets/')) continue;
            writeFileSync(path, code.replaceAll('"assets/', '"/assets/'));
          }
        },
      },
    ],
    resolve: {
      alias: {
        "@": fileURLToPath(new URL("./src", import.meta.url)),
      },
    },
    server: {
      proxy: {
        "/api/v1/i18n": i18nProxy(proxyTarget),
      },
    },
    build: {
      rolldownOptions: {
        output: {
          codeSplitting: {
            groups: [
              {
                name: "gem-system",
                test: /node_modules[\\/]@gem-org[\\/]gem-system[\\/]/,
              },
              {
                name: "gemffects",
                test: /node_modules[\\/]@gem-org[\\/]gemffects[\\/]/,
              },
              {
                name: "gemsitions",
                test: /node_modules[\\/]@gem-org[\\/]gemsitions[\\/]/,
              },
              {
                name: "vendor",
                test: /node_modules[\\/]/,
              },
            ],
          },
        },
      },
      chunkSizeWarningLimit: 1500,
    },
  };
});


