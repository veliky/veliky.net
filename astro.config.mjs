// @ts-check
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://veliky.net",
  i18n: {
    defaultLocale: "en",
    locales: ["en", "ru", "es"],
    routing: {
      // en lives at the root without a prefix; ru/es get /ru/ and /es/.
      prefixDefaultLocale: false,
    },
  },
  build: {
    // SPEC §9: first paint is the finished page — no render-blocking CSS.
    inlineStylesheets: "always",
  },
});
