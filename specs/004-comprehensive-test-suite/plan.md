# Implementation Plan: Comprehensive Automated Test Suite

**Branch**: `004-comprehensive-test-suite` | **Date**: 2026-12-13 | **Spec**: [spec.md](./spec.md)

## Summary

Expand the current 3-file (`20`-test) baseline in `tests/` into a full-stack three-layer automated verification architecture covering:
1. **Unit & Route-Contract Layer (`@rstest/core` `node` project)**: 100% coverage of `lib/` utilities, SEO metadata, site URL resolution, JSON-LD builders, URL/contact sanitization boundaries, bilingual content/use-case integrity, physical `public/` asset checks, GitHub release/translation resilience, and discovery routes (`sitemap.ts`, `robots.ts`, `llms.txt`, `llms-full.txt`).
2. **Component DOM Interaction Layer (`@rstest/core` `jsdom` project + Testing Library)**: Interactive unit/DOM coverage for `ContactForm`, `FaqAccordion`, `ScreenshotGallery`, `ScanWorkflowTabs`, `ReleaseTimeline`, `HeroSection`, `ApkQrCode`, `ScrollProgress`, `BackToTopButton`, `ThemeToggle`, `LanguageSwitcher`, and `RouteLoadingProvider` / `DeferredFooter`.
3. **End-to-End Browser & Responsive Layer (Playwright)**: Real Chromium checks across `/id` and `/en` routes, light/dark themes, interactive flows, scroll progress reset on navigation, console/HTTP error checks, and `0px` horizontal overflow across `320x568`, `768x1024`, and `1440x900`.
4. **CI Automation**: Fast CI workflow (`.github/workflows/ci.yml`) running `lint`, `typecheck`, and `pnpm test` on every `push`/`pull_request`, plus on-demand E2E workflow (`.github/workflows/e2e.yml`) via `workflow_dispatch`.

## Technical Context

**Language/Version**: TypeScript `5` (`strict: true`), React `19.3.1`, Next.js `16.5.1` (App Router)

**Primary Dependencies**: Existing runtime (`next`, `react`, `react-dom`, `framer-motion`, `lenis`, `lucide-react`, `radix-ui`, `uqr`) + proposed test `devDependencies` (awaiting user confirmation before install per workspace rule): `@testing-library/react`, `@testing-library/user-event`, `@testing-library/jest-dom`, `jsdom`, `@playwright/test`

**Storage**: Static content dictionaries (`lib/content/`) & static assets (`public/`); no database

**Testing**: `@rstest/core` (`0.12.6`) with `unit` (`node`) and `dom` (`jsdom`) projects + `@playwright/test` (`tests/e2e/`)

**Target Platform**: Node.js `22` / Windows local dev & Ubuntu `ubuntu-latest` GitHub Actions runner; target web browser Chromium (Mobile `320px`, Tablet `768px`, Desktop `1440px`)

**Project Type**: Static-first bilingual Next.js web application (`scansaku-web`)

**Performance Goals**: `pnpm test` (`unit` + `dom`) completes deterministically offline in `< 10s`; `oxlint --type-aware` passes with 0 warnings/0 errors

**Constraints**: No unverified ScanSaku claims or fabricated app metrics in real content assertions; `env` and `fetch` mocks strictly restored per test; `oxlint --type-aware` + `tsc --noEmit` must pass on all new test & config files

**Scale/Scope**: 17 `lib/` modules, 11+ `app/` route handlers/pages, ~12 primary interactive components, 3 responsive viewports

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle / Gate | Status | Justification / Compliance |
|------------------|--------|----------------------------|
| I. Product-Focused | PASS | Tests validate all ScanSaku Android product routes, CTA links, APK URLs, and use-cases. |
| II. Accuracy & Content Integrity | PASS | Content integrity tests enforce parity, zero `—` filler, zero fabricated ratings, and real screenshot files in `public/`. |
| III. User-Centric | PASS | DOM and E2E tests verify interactive controls, forms, accordions, QR visibility, and error states across locales. |
| IV. Responsive-First | PASS | Playwright E2E verifies `0px` horizontal overflow and layout integrity across `320x568`, `768x1024`, and `1440x900`. |
| V. SEO-Friendly | PASS | Dedicated tests cover `buildPageMetadata`, `buildUseCaseMetadata`, JSON-LD schemas, `sitemap`, `robots`, `llms.txt`, and `llms-full.txt`. |
| VI. Maintainability | PASS | Modular test separation (`unit` vs `components` vs `e2e`) with shared clean DOM setup helpers; `< 500` lines per test file. |
| VII. Security & Performance | PASS | Adversarial tests for URL spoofing, `mailto:` protocol length caps, path traversal, and JSON-LD script-tag escaping. |
| Dependency Approval Rule | GATE | New `devDependencies` (`@testing-library/*`, `jsdom`, `@playwright/test`) are explicitly documented here and in user review before installation. |

*Post-Design Re-Check*: Design maintains strict file modularity, respects Indonesian code comments & English identifiers, leaves `ScanWorkflowTabs.tsx` runtime code untouched, and enforces complete offline isolation for CI tests.

## Project Structure

### Documentation (this feature)

```text
specs/004-comprehensive-test-suite/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── test-contracts.md
├── checklists/
│   └── requirements.md
└── tasks.md
```

### Source Code & Test Layout (repository root)

```text
.github/
└── workflows/
    ├── security-audit.yml        # Existing
    ├── ci.yml                    # New: lint, typecheck, pnpm test (push/PR)
    └── e2e.yml                   # New: Playwright E2E (workflow_dispatch)

rstest.config.mts                 # Updated: multi-project (unit: node, dom: jsdom)
playwright.config.ts              # New: Chromium E2E across 3 viewports
package.json                      # Updated: test:unit, test:dom, test:e2e, new devDependencies

tests/
├── setup-dom.ts                  # New: Testing Library matchers + Next/Motion/Observer mocks
├── contact-validation.test.ts    # Expanded: boundary lengths, multiline sanitization, 1850-char URI cap
├── content-integrity.test.ts     # Expanded: disk asset verification, use-cases, copy hygiene, locale helpers
├── github-releases.test.ts       # Expanded: translation line mismatch, pre-release-only, network failures
├── seo-and-discovery.test.ts     # New: site-url, metadata, JSON-LD, sitemap, robots, llms.txt, llms-full.txt
├── url-security.test.ts          # New: official URL allowlist spoofing & screenshot traversal edges
├── components/
│   ├── contact-and-updates.test.tsx  # New: ContactForm, ReleaseTimeline, ApkQrCode
│   ├── interactive-sections.test.tsx # New: FaqAccordion, ScreenshotGallery, ScanWorkflowTabs, HeroSection
│   └── layout-and-scroll.test.tsx    # New: RouteLoadingProvider/DeferredFooter, ScrollProgress, BackToTop, Theme/Lang
└── e2e/
    ├── navigation-and-seo.spec.ts    # New: /id & /en routes, redirects, metadata/canonical/robots, 404
    ├── interactive-flows.spec.ts     # New: contact form, FAQ, screenshot modal, workflow tabs, theme/lang toggle
    └── responsive-and-scroll.spec.ts # New: 320px/768px/1440px overflow, scroll progress reset, console/HTTP 0-error
```

**Structure Decision**: Organize `@rstest/core` tests cleanly using two projects in `rstest.config.mts` (`unit` matching `tests/*.test.ts` on `node`, `dom` matching `tests/components/**/*.test.tsx` on `jsdom`), while keeping Playwright specs isolated under `tests/e2e/*.spec.ts` so `pnpm test` stays instant and CI-friendly.

## Complexity Tracking

| Deviation / Addition | Why Needed | Simpler Alternative Rejected Because |
|----------------------|------------|-------------------------------------|
| New `devDependencies` (`@testing-library/react`, `@testing-library/user-event`, `@testing-library/jest-dom`, `jsdom`, `@playwright/test`) | Explicitly requested by user (`FR-008` Option C) to test React components and real Chromium E2E flows | Keeping `@rstest/core` node-only leaves UI interaction regressions and cross-viewport CSS/scroll glitches untested |
