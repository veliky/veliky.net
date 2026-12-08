// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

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
  // Every page exists in en/ru/es; the sitemap lists them with hreflang links.
  trailingSlash: "always",
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: "en",
        locales: { en: "en", ru: "ru", es: "es" },
      },
    }),
  ],
  build: {
    // SPEC §9: first paint is the finished page — no render-blocking CSS.
    inlineStylesheets: "always",
  },
});
