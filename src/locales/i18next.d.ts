import "i18next";
import type { defaultNS } from "./index.ts";
import type { DocsResources } from "./resources.types.ts";

declare module "i18next" {
  interface CustomTypeOptions {
    defaultNS: typeof defaultNS;
    resources: DocsResources;
  }
}
