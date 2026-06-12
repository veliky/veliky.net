# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@SPEC.md

## Project state

Greenfield. The repo is currently the Astro minimal starter (`src/pages/index.astro` only). The full requirements live in `SPEC.md` (Russian) — it is the source of truth for scope, content, performance budgets, and acceptance criteria. Build against the spec, not against the existing scaffold.

This is a full rewrite of the existing veliky.net (an old Parcel-based site). The old site is **not** maintained or referenced — do not port its code.

## Commands

Package manager is **pnpm** (Node >= 22.12.0).

| Command | Action |
|---|---|
| `pnpm dev` | Dev server at `localhost:4321` |
| `pnpm build` | Production build to `./dist/` |
| `pnpm preview` | Preview the build locally |
| `pnpm astro check` | Type-check `.astro` files |
| `pnpm exec prettier --write .` | Format (prettier + prettier-plugin-astro) |

No test runner is configured. The real acceptance gate is Lighthouse mobile (Slow 4G) — see SPEC §16.

## Hard constraints (from SPEC — easy to violate)

- **Static output only.** No backend, no forms, no chat widgets.
- **Hand-written CSS only**: design tokens (custom properties) + modern-normalize + scoped styles in `.astro` components. No CSS frameworks, no Sass (use native CSS nesting).
- **Vanilla JS** in `<script>` inside `.astro` components. Vue integration may be installed but stays unused unless a component needs real state.
- **Email must not appear in static HTML** — assemble it client-side from parts and render as a `mailto:`. Verify with `curl | grep`.
- **No preloader / skeletons.** First render is the finished page. `build.inlineStylesheets: 'always'`.
- **No GA4 / cookies / cookie banner.** Cookieless analytics only (Cloudflare Web Analytics or GoatCounter).
- Site must work fully with JS disabled (except the YouTube player and photo gallery).
- Performance budget: home page first load < 150 KB transfer, CLS = 0, Lighthouse >= 95 across all four categories.

## i18n

Locales: `en` (default, no prefix), `ru`, `es` via Astro's i18n routing. Subdomains `ru.`/`es.` 301-redirect to paths. Every locale needs its own title/description/og and mutual `hreflang` (incl. `x-default`) — not copies of the English.

## Deploy

Cloudflare Pages (free tier), deployed from git. `_headers` file drives CSP and security headers (target: A on securityheaders.com).
