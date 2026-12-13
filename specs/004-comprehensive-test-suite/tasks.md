---

description: "Actionable task breakdown for 004-comprehensive-test-suite"
---

# Tasks: Comprehensive Automated Test Suite

**Input**: Design documents from `/specs/004-comprehensive-test-suite/`
**Prerequisites**: [plan.md](file:///c:/laragon/www/scansaku-web/specs/004-comprehensive-test-suite/plan.md), [spec.md](file:///c:/laragon/www/scansaku-web/specs/004-comprehensive-test-suite/spec.md), [research.md](file:///c:/laragon/www/scansaku-web/specs/004-comprehensive-test-suite/research.md), [data-model.md](file:///c:/laragon/www/scansaku-web/specs/004-comprehensive-test-suite/data-model.md), [contracts/test-contracts.md](file:///c:/laragon/www/scansaku-web/specs/004-comprehensive-test-suite/contracts/test-contracts.md)

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: User story traceability (`[US1]`, `[US2]`, `[US3]`, `[US4]`)
- Exact file paths included in every task

---

## Phase 1: Setup (Approved Test Dependencies & Scripts)

**Purpose**: Install approved DOM and E2E testing devDependencies and expose unified runner scripts in `package.json`.

- [X] T001 Install approved devDependencies (`@testing-library/react`, `@testing-library/user-event`, `@testing-library/jest-dom`, `jsdom`, `@playwright/test`) and Chromium browser binary in `package.json` and `pnpm-lock.yaml`
- [X] T002 Update test scripts (`test:unit`, `test:dom`, `test:e2e`) in `package.json` per `contracts/test-contracts.md`

---

## Phase 2: Foundational (Multi-Project Runner, DOM Setup & E2E Config)

**Purpose**: Configure Rstest multi-project isolation (`unit` on `node` and `dom` on `jsdom`), shared DOM setup/mocks, and Playwright configuration before writing user story test suites.

**⚠️ CRITICAL**: No component DOM (`US4`) or Playwright E2E tasks can run until this phase completes; pure Node tests (`US1`, `US2`, `US3`) require `rstest.config.mts` project separation (`unit`).

- [X] T003 Configure `unit` (`tests/*.test.ts`, `node`) and `dom` (`tests/components/**/*.test.tsx`, `jsdom`) projects in `rstest.config.mts` (depends on T001)
- [X] T004 [P] Create Testing Library matchers, `cleanup()` lifecycle hook, Next.js stubs (`next/image`, `next/link`, `next/navigation`), Framer Motion stub, and `matchMedia`/`ResizeObserver`/`IntersectionObserver` stubs in `tests/setup-dom.ts`
- [X] T005 [P] Create Playwright Chromium configuration with `webServer` (`timeout: 120000`, `testDir: "./tests/e2e"`) targeting `http://localhost:3000` in `playwright.config.ts`
- [X] T006 [P] Verify test glob rules and TypeScript strict compatibility for `.tsx` component specs and `tests/e2e/*.spec.ts` in `.oxlintrc.json` and `tsconfig.json`

**Checkpoint**: `pnpm test:unit`, `pnpm test:dom`, `pnpm lint`, and `pnpm typecheck` execute cleanly with configured environments.

---

## Phase 3: User Story 1 - Full SEO, Metadata & Discovery Route Verification (Priority: P1) 🎯 MVP

**Goal**: Achieve 100% deterministic coverage across base URL precedence, page & use-case metadata, JSON-LD builders, `sitemap.xml`, `robots.txt`, `llms.txt`, and `llms-full.txt`.

**Independent Test**: Run `pnpm test:unit` targeting `tests/seo-and-discovery.test.ts` and `tests/content-integrity.test.ts` offline and confirm all positive and negative SEO assertions pass.

- [X] T007 [P] [US1] Create tests covering `getSiteUrl()` precedence/trailing-slash normalization, `buildPageMetadata()` across all `9` page keys × `2` locales, and `buildUseCaseMetadata()` valid/invalid slug handling per `data-model.md` (`SEO & Discovery Coverage Matrix`) in `tests/seo-and-discovery.test.ts`
- [X] T008 [US1] Add route-contract tests in `tests/seo-and-discovery.test.ts` covering `sitemap()` (`24` localized URLs without root redirect), `robots()`, `llms.txt` `GET()` (dynamic version & mocked offline fallback), and `llms-full.txt` `GET()` (depends on T007)
- [X] T009 [P] [US1] Expand JSON-LD tests in `tests/content-integrity.test.ts` covering `buildWebSiteJsonLd`, `buildBreadcrumbJsonLd`, and dynamic `versionOverride` normalization in `buildSoftwareApplicationJsonLd`

**Checkpoint**: User Story 1 MVP complete and verified independently via `pnpm test:unit`.

---

## Phase 4: User Story 2 - Exhaustive Content, Asset & Security Boundary Validation (Priority: P2)

**Goal**: Verify physical existence of all media assets on disk, bilingual use-case & locale lookup parity, copywriting hygiene (`—` / fabricated metrics), and adversarial security boundaries for URL allowlisting and contact URI sanitization.

**Independent Test**: Run `pnpm test:unit` and verify all adversarial URL spoofing, traversal, boundary-length, `1850`-character `mailto:` cap, and disk asset checks pass.

- [X] T010 [P] [US2] Create dedicated adversarial test suite for `isOfficialScanSakuUrl` (prefix spoofing, HTTP rejection, invalid strings, `mailto:` header/recipient injection) and `isVerifiedScreenshotPath` (`..` traversal, wrong folder, invalid extensions) per `data-model.md` (`Security & Sanitization Boundary Matrix`) in `tests/url-security.test.ts`
- [X] T011 [P] [US2] Expand boundary tests in `tests/contact-validation.test.ts` covering min/max lengths (`2..80` name, `3..120` subject, `10..2000` message), invalid category rejection, `sanitizeMultiline` control bytes, and `1850`-character `mailto:` Unicode/ASCII truncation (`fitEncodedBody`) per `data-model.md` (`Security & Sanitization Boundary Matrix`)
- [X] T012 [US2] Expand content & asset integrity checks in `tests/content-integrity.test.ts` verifying `isValidLocale`, `getContent`, `getUseCases`/`getUseCaseBySlug` positive & missing slugs, absence of em-dash `—` across all copy fields, and physical `fs.existsSync` check for every screenshot and `profile.iconPath` under `public/` (depends on T009)

**Checkpoint**: Security, sanitization, content parity, and asset existence regressions are covered and passing offline.

---

## Phase 5: User Story 4 - Interactive UI Component & End-to-End Browser Verification (Priority: P2)

**Goal**: Test interactive React components in jsdom and run end-to-end Chromium journeys covering navigation, SEO tags, interactive widgets, scroll progress reset, and `0px` horizontal overflow across `320x568`, `768x1024`, and `1440x900`.

**Independent Test**: Run `pnpm test:dom` for isolated UI components and `pnpm test:e2e` against localhost to verify zero console errors, zero HTTP errors, and zero horizontal overflow across all three viewport presets.

- [X] T013 [P] [US4] Create DOM interaction tests for `ContactForm` (inline validation errors, category switch to `bug` revealing direct GitHub Issue action, URI generation), `ReleaseTimeline` (empty state CTA vs populated sections), and `ApkQrCode` (SVG rendering) in `tests/components/contact-and-updates.test.tsx`
- [X] T014 [P] [US4] Create DOM interaction tests for `FaqAccordion` (single expand/collapse toggle), `ScreenshotGallery` (opening & closing lightbox dialog), `ScanWorkflowTabs` (4-stage tab selection & content switch), and `HeroSection` (dynamic `latestVersion` badge & fallback) in `tests/components/interactive-sections.test.tsx`
- [X] T015 [P] [US4] Create DOM tests for `SiteHeader` (mobile drawer toggle), `RouteLoadingProvider`/`DeferredFooter` (hidden footer while `isRouteLoading === true`), `ScrollProgress` (reset to `0` on mount / short page), `BackToTopButton` (threshold visibility after `scrollY > 400`), `ThemeToggle`, and `LanguageSwitcher` in `tests/components/layout-and-scroll.test.tsx`
- [X] T016 [P] [US4] Create Playwright E2E spec verifying `/` permanent redirect to `/id`, core `/id` and `/en` route rendering, canonical/robots/llms/sitemap availability, and `noindex` 404 handling in `tests/e2e/navigation-and-seo.spec.ts`
- [X] T017 [P] [US4] Create Playwright E2E spec verifying ContactForm validation & `bug` topic toggle, FAQ accordion toggle, Screenshot modal open/close, ScanWorkflowTabs switching, Download QR visibility toggle (`hidden sm:flex`), SiteHeader mobile drawer (`320x568`), ThemeToggle persistence, and LanguageSwitcher routing in `tests/e2e/interactive-flows.spec.ts`
- [X] T018 [P] [US4] Create Playwright E2E spec verifying `0px` horizontal overflow (`scrollWidth <= clientWidth`), zero console/page/HTTP `>= 400` errors across `320x568`, `768x1024`, and `1440x900` (`data-model.md` `Interactive Component & E2E Viewport Matrix`), and `ScrollProgress` reset to `scaleX(0)` after route transitions in `tests/e2e/responsive-and-scroll.spec.ts`

**Checkpoint**: Full component DOM (`pnpm test:dom`) and Chromium E2E (`pnpm test:e2e`) suites pass cleanly.

---

## Phase 6: User Story 3 - Dynamic GitHub Releases & Lightweight Translation Resilience (Priority: P3)

**Goal**: Cover remaining edge cases in GitHub release mapping, latest-release summary fallback, target-language heuristics, and batch translation resilience.

**Independent Test**: Run `pnpm test:unit` targeting `tests/github-releases.test.ts` offline and confirm all edge cases pass without live network access.

- [X] T019 [US3] Expand `tests/github-releases.test.ts` to cover `isLikelyTargetLanguage` English/numeric inputs, `translateReleaseNote` line-count mismatch fallback & network timeout/exception handling, pre-release-only `fetchLatestReleaseInfo` fallback, and missing `.apk` asset handling

**Checkpoint**: All `unit`, `dom`, and `e2e` user story test suites pass independently.

---

## Phase 7: Polish, CI Workflows & Full Verification

**Purpose**: Automate Fast CI checks and optional on-demand E2E workflow in GitHub Actions, verify project documentation parity, and run every quality gate.

- [X] T020 [P] Create Fast CI workflow running `pnpm lint`, `pnpm typecheck`, and `pnpm test` on `push` and `pull_request` to `main` in `.github/workflows/ci.yml`
- [X] T021 [P] Create on-demand E2E Playwright workflow (`workflow_dispatch`) running `pnpm build` and `pnpm test:e2e` in `.github/workflows/e2e.yml`
- [X] T022 Run full verification (`pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build`, and `pnpm test:e2e`) and validate against `specs/004-comprehensive-test-suite/quickstart.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: Starts immediately (`T001` requires dependency approval before installation).
- **Phase 2 (Foundational)**: Depends on Phase 1 (`T003` depends on `T001`; `T004`–`T006` can run in parallel once `T001` completes).
- **Phase 3 (US1 - P1)**, **Phase 4 (US2 - P2)**, **Phase 6 (US3 - P3)**: Depend on `T003` (`unit` project ready); all three can run in parallel across distinct test files.
- **Phase 5 (US4 - P2)**: DOM tasks (`T013`–`T015`) depend on `T003` + `T004`; E2E tasks (`T016`–`T018`) depend on `T005`.
- **Phase 7 (Polish & CI)**: Workflows (`T020`, `T021`) can run in parallel once `package.json` scripts (`T002`) and test directories exist; `T022` runs last after all tasks complete.

### Parallel Example: User Story 4

```text
T013 tests/components/contact-and-updates.test.tsx
T014 tests/components/interactive-sections.test.tsx
T015 tests/components/layout-and-scroll.test.tsx
T016 tests/e2e/navigation-and-seo.spec.ts
T017 tests/e2e/interactive-flows.spec.ts
T018 tests/e2e/responsive-and-scroll.spec.ts
```

---

## Implementation Strategy

### Incremental Delivery

1. Approve and install devDependencies (`T001`–`T002`) and wire multi-project/E2E runners (`T003`–`T006`).
2. Deliver MVP SEO & discovery coverage (`US1`: `T007`–`T009`).
3. Lock down security, contact boundaries, content parity, and disk asset checks (`US2`: `T010`–`T012`).
4. Add interactive React DOM tests (`T013`–`T015`) and Playwright cross-viewport E2E tests (`T016`–`T018`), plus release/translation resilience edges (`T019`).
5. Add GitHub Actions workflows (`T020`–`T021`) and execute full verification (`T022`).
