# Phase 0 Research: Comprehensive Automated Test Suite

**Feature**: `004-comprehensive-test-suite` | **Date**: 2026-12-13

## Research Decisions

### 1. Multi-Environment Runner Architecture (`unit` + `dom`) with Rstest
- **Decision**: Retain `@rstest/core` (`0.12.6`) as the unified runner for both Node unit/route-contract tests (`tests/unit/**/*.test.ts` and existing `tests/*.test.ts`) and React component DOM tests (`tests/components/**/*.test.tsx`), using Rstest multi-project configuration (`unit` on `node` environment, `dom` on `jsdom` environment with `@testing-library/react`, `@testing-library/user-event`, and `@testing-library/jest-dom`).
- **Rationale**: Keeping one runner for `pnpm test` avoids splitting Jest/Vitest alongside Rstest, keeps execution under a few seconds, preserves existing `tests/*.test.ts`, and allows automatic `pnpm test` execution in Fast CI without browser binary overhead.
- **Alternatives Considered**: Replacing Rstest with Vitest (rejected: unnecessary migration churn when Rstest is already configured and working). Running DOM tests inside Playwright component testing (rejected: slower startup and heavier CI dependency than `jsdom` + Testing Library).

### 2. React 19 DOM Testing Library & Next.js Module Mocking
- **Decision**: Install `@testing-library/react` (v16+, React 19 compatible), `@testing-library/user-event`, `@testing-library/jest-dom`, and `jsdom` as `devDependencies`. Provide lightweight test doubles in `tests/setup-dom.ts` for `next/image`, `next/link`, `next/navigation` (`usePathname`, `useRouter`), `framer-motion` (MotionConfig / reduced motion / `m.*` primitives), and browser APIs absent in `jsdom` (`ResizeObserver`, `matchMedia`, `IntersectionObserver`).
- **Rationale**: Interactive components (`ContactForm`, `FaqAccordion`, `ScreenshotGallery`, `ScanWorkflowTabs`, `HeroSection`, `ScrollProgress`, `BackToTopButton`, `ApkQrCode`, `ThemeToggle`, `LanguageSwitcher`, `ReleaseTimeline`) rely on Next.js navigation/image primitives and `framer-motion/m` (`LazyMotion strict`). Deterministic stubs keep component tests fast, isolated, and flake-free.
- **Alternatives Considered**: Rendering full Next.js `AppRouterContext` internals in jsdom (rejected: brittle across Next.js 16 upgrades and redundant because real routing is already covered by Playwright E2E).

### 3. End-to-End Browser Testing with Playwright
- **Decision**: Install `@playwright/test` as a `devDependency` and configure `playwright.config.ts` (`tests/e2e/*.spec.ts`) running Chromium across mobile (`320x568`), tablet (`768x1024`), and desktop (`1440x900`) viewports, wired to `"test:e2e": "playwright test"` in `package.json`.
- **Rationale**: Chromium-based Playwright E2E verifies real CSS sticky behavior, `overflow-x-clip`, theme initialization script (`localStorage` + `data-theme`), route loading transitions + footer deferral, scroll progress reset on navigation, and client-side interactivity that `jsdom` cannot simulate. Single-engine Chromium keeps `workflow_dispatch` CI fast and disk usage modest.
- **Alternatives Considered**: Multi-engine matrix (Chromium + WebKit + Firefox) on every run (rejected for default setup due to 3x browser download time; can be added later if needed).

### 4. Fast CI vs. On-Demand E2E Workflow Split
- **Decision**: Add `.github/workflows/ci.yml` triggered on `push` and `pull_request` to `main` running `pnpm lint`, `pnpm typecheck`, and `pnpm test` (unit + contract + DOM). Add `.github/workflows/e2e.yml` triggered by `workflow_dispatch` (and optional manual pre-release runs) to install Chromium, run `pnpm build`, and execute `pnpm test:e2e`.
- **Rationale**: Directly implements clarification `FR-009` (Option B), keeping PR feedback fast while making full E2E verification reproducible both locally and in GitHub Actions.
- **Alternatives Considered**: Running Playwright E2E on every PR commit (rejected per `FR-009` to keep PR checks fast and lightweight).

### 5. Offline Determinism for Networked Modules
- **Decision**: All unit, route-contract (`llms.txt`, `sitemap`, `robots`), and DOM tests mock `globalThis.fetch` and restore `process.env` / `globalThis.fetch` in `try/finally` or `afterEach` hooks, including short timeouts or error cases. Asset integrity tests verify every path referenced in `lib/content/` (`screenshots`, `profile.iconPath`) physically exists under `public/`.
- **Rationale**: Guarantees `SC-002` (offline repeatability and order independence) and `SC-003` (missing asset and external failure regression detection).
- **Alternatives Considered**: Allowing live GitHub API hits in unit tests (rejected: flaky under rate limits and slow/failing offline).
