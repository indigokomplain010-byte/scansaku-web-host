<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Project: scansaku-web

Official static-first, bilingual (`/id` default, `/en`) website for the Android app **ScanSaku** (`https://github.com/Arxy-Wins/ScanSaku`).

## Tech Stack

- Next.js `16.5.1` (App Router, multiple root layouts, `globalNotFound`), React `19.3.1`, TypeScript `5` (strict)
- Tailwind CSS `4` (`@tailwindcss/postcss`, CSS custom properties for light/dark theme via `data-theme`)
- `framer-motion` `15.0.2` via `<LazyMotion features={loadMotionFeatures} strict>` + `framer-motion/m`
- Linter: `oxlint` `1.97.0` (`--type-aware`, with `oxlint-tsgolint`, no ESLint)
- Test runner: `@rstest/core` `0.12.6` (`rstest`, no Vitest)

## Commands

- Dev: `pnpm dev`
- Build: `pnpm build` (runs `oxlint --type-aware && next build`)
- Lint: `pnpm lint` (`oxlint --type-aware`)
- Type check: `pnpm exec tsc --noEmit`
- Test: `pnpm test` (`rstest`)

## Architecture & Key Paths

- `app/(root)/layout.tsx` & `app/(root)/page.tsx`: root redirect (`permanentRedirect("/id")`)
- `app/global-not-found.tsx`: 404 handler (`noindex, nofollow`)
- `app/[locale]/layout.tsx`: locale root layout (`<html lang={locale}>`, Geist Sans only with `display: "swap"`, `THEME_INIT_SCRIPT`, `MotionProvider`, `SplashPreloader`, `SiteHeader`, `SiteFooter`)
- `app/[locale]/template.tsx`: route-change scanner preview (`LoadingState`, scroll-to-top)
- `app/[locale]/`: `page.tsx`, `features`, `screenshots`, `about`, `how-to-use`, `updates`, `download`, `contact`, `privacy`, `use-cases/[slug]`
- SEO routes: `app/sitemap.ts`, `app/robots.ts`, `app/llms.txt/route.ts`, `app/llms-full.txt/route.ts`, `app/[locale]/opengraph-image.tsx`
- Content (no DB / no runtime CMS): `lib/content/site-config.ts`, `id.ts`, `en.ts`, `screenshots-id.ts`, `screenshots-en.ts`, `use-cases.ts`, `types.ts`, `index.ts`
- SEO helpers: `lib/seo/metadata.ts`, `lib/seo/json-ld.ts` (`serializeJsonLd`), `lib/seo/site-url.ts` (`.env.example` -> `NEXT_PUBLIC_SITE_URL`)
- Validation: `lib/validation/contact.ts`, `lib/validation/urls.ts`
- Motion runtime: `lib/motion-features.ts` (async `domMax` export for `LazyMotion`)
- Tests: `tests/contact-validation.test.ts`, `tests/content-integrity.test.ts`
- Media: `public/images/screenshot/ss-1.webp`..`ss-10.webp`, `public/images/scansaku-logo.svg`, `public/images/og-scansaku.png`, `public/favicon/`
- Specs & Constitution: `.specify/memory/constitution.md`, `specs/001-scansaku-official-website/`

## Conventions & Boundaries

- **Content integrity (mandatory):** Single Android app only. Never fabricate features, ratings, user counts, download links, or developer identities. Only use verified facts from `docs/README-ScanSaku.md` and real app screenshots.
- **Bilingual parity:** Update `id.ts`/`en.ts`, `screenshots-id.ts`/`screenshots-en.ts`, and `use-cases.ts` together. Keep copy concise and free of AI-slop filler or em-dashes (`—`).
- **Naming & comments:** English for identifiers (variables, functions, types, classes); Indonesian for code comments.
- **Modularity:** Keep files focused and under 500 lines. No new dependencies without approval.
- **Motion:** Always import `* as m from "framer-motion/m"` inside `MotionProvider` (`LazyMotion strict`). Do not import full `motion` eagerly. Use CSS `@keyframes` (`scan-vertical`, `scan-progress`) for frame-0 loader animations.
- **Images, caching & security:** `next.config.ts` uses `images: { formats: ["image/avif", "image/webp"], minimumCacheTTL: 2678400 }`, `Cache-Control` headers for `/images/*` and `/favicon/*`, and `Content-Security-Policy-Report-Only`. Set accurate `sizes` on `next/image` (e.g. `sizes="220px"` for `max-w-[220px]` cards), use `serializeJsonLd` for JSON-LD scripts, and keep `rel="noopener noreferrer"` on `target="_blank"` links.
- **Verification before done:** Run `pnpm lint`, `pnpm exec tsc --noEmit`, and `pnpm test`.
