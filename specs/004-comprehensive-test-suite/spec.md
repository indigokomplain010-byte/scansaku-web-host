# Feature Specification: Comprehensive Automated Test Suite

**Feature Branch**: `004-comprehensive-test-suite`

**Created**: 2026-12-13

**Status**: Draft

**Input**: User description: "Cek testing yang ada dan tambahkan agar sangat lengkap"

## Clarifications

### Session 2026-12-13

- Q: Cakupan layer pengujian apa yang harus disertakan dalam suite test ini mengingat aturan proyek untuk menghindari penambahan dependensi baru? (FR-008) → A: Full Stack (Unit + Component DOM + E2E Browser), mencakup unit/route-contract tests, DOM interaction tests untuk komponen UI interaktif, serta end-to-end browser tests lintas halaman dan viewport (dengan persetujuan penambahan devDependency testing yang diperlukan).
- Q: Bagaimana kebijakan eksekusi otomatis di GitHub Actions CI untuk lint, typecheck, unit/DOM test, dan E2E browser test? (FR-009) → A: Fast CI + E2E On-Demand — jalankan lint, typecheck, dan unit + DOM tests otomatis di setiap push/PR, serta sediakan E2E browser test via script lokal dan pemicu manual (`workflow_dispatch`).

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Full SEO, Metadata & Discovery Route Verification (Priority: P1)

A project maintainer runs the automated test suite after updating pages, copy, or environment configuration and receives immediate verification that every Indonesian (`/id`) and English (`/en`) page generates accurate canonical URLs, bilingual alternate links, OpenGraph/Twitter tags, structured data (`SoftwareApplication`, `FAQPage`, `HowTo`, `BreadcrumbList`, `WebSite`), sitemap entries, robots directives, and AI-discovery documents (`llms.txt`, `llms-full.txt`).

**Why this priority**: SEO, bilingual discoverability, and structured data integrity are core constitutional mandates; regressions in metadata, canonical URLs, or sitemap routes can silently break search engine indexing without causing build failures.

**Independent Test**: Execute the SEO and discovery test cases in isolation and confirm that all 9 core pages across both locales, all use-case guides, site URL precedence rules, sitemap entries, robots output, and discovery text endpoints pass validation for both valid and invalid inputs.

**Acceptance Scenarios**:

1. **Given** any supported locale (`id` or `en`) and any core page or use-case slug, **When** page metadata is generated, **Then** canonical URLs, `hreflang` alternates (`id`, `en`, `x-default`), OpenGraph image links, and localized keywords/titles match expected patterns, while unknown use-case slugs return empty metadata safely.
2. **Given** environment URL configuration variables (`NEXT_PUBLIC_SITE_URL`, `VERCEL_PROJECT_PRODUCTION_URL`, or unset defaults), **When** resolving the base site URL, **Then** explicit configuration takes precedence, trailing slashes are stripped, and fallback resolves cleanly to the official production domain.
3. **Given** the sitemap, robots, and AI-discovery (`llms.txt`, `llms-full.txt`) generators, **When** invoked under both normal and offline-release fallback conditions, **Then** all bilingual routes are emitted without duplicate root redirects and dynamic version lines degrade gracefully.

---

### User Story 2 - Exhaustive Content, Asset & Security Boundary Validation (Priority: P2)

A maintainer adds new screenshots, release notes, feature descriptions, or contact channels and relies on automated tests to verify that bilingual parity holds across every section, every referenced media asset actually exists in public storage, copywriting remains free of forbidden placeholder patterns, and security/sanitization guards block untrusted URLs, path traversals, and URI length/header overflows.

**Why this priority**: Content accuracy and security validation are non-negotiable rules in the constitution; broken screenshot paths, missing translations, or weak URL/contact sanitization directly harm user trust and browser security.

**Independent Test**: Run content integrity, asset existence, URL validation, and contact sanitization tests against both valid ScanSaku data and crafted adversarial inputs to verify strict rejection of unsafe inputs and complete bilingual parity.

**Acceptance Scenarios**:

1. **Given** all Indonesian and English content dictionaries and use-case guides, **When** content integrity checks run, **Then** every locale lookup (`isValidLocale`, `getContent`), feature category, workflow stage, screenshot path on disk, FAQ item, privacy section, and copy hygiene rule (no em-dash filler or fabricated rating claims) passes without mismatch.
2. **Given** URL and path validation helpers, **When** tested with lookalike domains (prefix spoofing), arbitrary HTTPS hosts, query-parameter tricks, directory traversal sequences (`..`), or non-image extensions, **Then** all untrusted inputs are strictly rejected while official repository, issue, donation, and verified screenshot paths pass.
3. **Given** contact form validation and URI builders, **When** tested with boundary field lengths (min/max boundaries for name, email, subject, message), unsupported categories, multiline control characters, and very long messages, **Then** validation error localization is accurate and generated `mailto:` URIs never exceed safe desktop protocol length limits while preserving valid percent-encoding.

---

### User Story 3 - Dynamic GitHub Releases & Lightweight Translation Resilience (Priority: P3)

A maintainer updates release-parsing or bilingual translation behavior and runs automated tests covering every combination of structured release sections, explicit bilingual blocks (`<!-- lang:id -->` / `<!-- lang:en -->` and language headings), automatic translation batching, target-language detection, and network failure fallbacks.

**Why this priority**: The updates and download pages depend on external GitHub release payloads and optional translation responses; exhaustive offline mock tests ensure the site never crashes, leaks unescaped markup, or shows broken metadata when external APIs fail or return unusual formats.

**Independent Test**: Execute the release parser, latest-release summary, and translation test suite with simulated API payloads and error responses without requiring live network access.

**Acceptance Scenarios**:

1. **Given** GitHub release payloads containing structured sections (English and Indonesian headings), uncategorized bullets, inline Markdown formatting, HTML comments, draft entries, or pre-releases, **When** mapped into release records, **Then** plain text is sanitized cleanly, drafts are excluded, pre-releases are labeled, and latest-release summaries prefer stable versions when present.
2. **Given** single-language vs explicit bilingual release bodies, **When** processed for `id` or `en`, **Then** explicit bilingual blocks bypass external translation calls, same-language texts skip unnecessary translation requests, and API failures or mismatched line counts safely fall back to the original text.

---

### User Story 4 - Interactive UI Component & End-to-End Browser Verification (Priority: P2)

A maintainer verifies interactive UI components (contact form validation and submission links, FAQ accordion toggles, screenshot modal dialog, workflow stage tabs, release timeline, QR download display, and scroll progress reset) alongside full end-to-end browser journeys across Indonesian and English routes, light/dark themes, and mobile/tablet/desktop viewports (`320px`, `768px`, `1440px`) with zero horizontal overflow or console/network errors.

**Why this priority**: Full-stack UI and browser E2E verification catches layout breakages, hydration/theme glitches, broken client navigation, and interactive regressions that pure unit tests cannot observe.

**Independent Test**: Run the component DOM test suite against isolated UI states and run the automated E2E browser suite against a running app instance across `/id` and `/en` pages and mobile/tablet/desktop viewports.

**Acceptance Scenarios**:

1. **Given** interactive UI components (contact form, FAQ accordion, screenshot gallery dialog, workflow tabs, release timeline), **When** rendered and interacted with in DOM tests, **Then** user inputs, validation messages, tab switches, modal open/close, and conditional GitHub Issue/Gmail/mailto actions behave according to contract.
2. **Given** the live website opened in a real headless browser across mobile (`320px`), tablet (`768px`), and desktop (`1440px`) viewports, **When** navigating between Indonesian and English pages, toggling theme/language, and scrolling through pinned/animated sections, **Then** pages render with zero console/page errors, zero HTTP errors, zero horizontal overflow, proper scroll progress reset on navigation, and verified CTA/download targets.

---

### Edge Cases

- What happens when `NEXT_PUBLIC_SITE_URL` includes trailing slashes or whitespace, or when only `VERCEL_PROJECT_PRODUCTION_URL` is set?
- What happens when `buildContactMailtoUri` receives multi-byte Unicode or emoji characters at the 1850-character URI truncation boundary (no split `%XX` sequences)?
- What happens when `isOfficialScanSakuUrl` receives `https://github.com/Arxy-Wins/ScanSaku.attacker.com` or `mailto:scansaku.official@gmail.com%0ABcc:evil@test.com`?
- What happens when `getUseCaseBySlug` receives an English slug under the Indonesian locale (or vice versa) or a non-existent slug?
- What happens when a screenshot entry references an image file missing from `public/images/screenshot/`?
- What happens when external translation responses return extra/fewer newlines, empty strings, HTTP 429/500 errors, or malformed JSON arrays?
- What happens when GitHub Releases returns only pre-releases (no stable release) or assets without any `.apk` file?

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The test suite MUST verify metadata generation (`buildPageMetadata`, `buildUseCaseMetadata`) across every supported page key (`home`, `features`, `screenshots`, `about`, `howToUse`, `updates`, `download`, `contact`, `privacy`), every use-case slug, and both locales (`id`, `en`), plus safe handling of invalid slugs.
- **FR-002**: The test suite MUST verify base URL resolution (`getSiteUrl`) priority rules, trailing-slash normalization, and default fallback behavior without side effects on process environment state across test cases.
- **FR-003**: The test suite MUST verify search and AI discovery outputs (`sitemap`, `robots`, `llms.txt`, `llms-full.txt`), including bilingual URL pairing, absence of root redirect URLs in the sitemap, and graceful fallback when release data is unavailable.
- **FR-004**: The test suite MUST verify structured data generators (`buildSoftwareApplicationJsonLd`, `buildWebSiteJsonLd`, `buildBreadcrumbJsonLd`, `buildFaqJsonLd`, `buildHowToJsonLd`) including dynamic `versionOverride` handling and safe JSON-LD script-tag escaping.
- **FR-005**: The test suite MUST verify content integrity beyond structural equality: locale lookup/fallback (`isValidLocale`, `getContent`), use-case lookup (`getUseCaseBySlug`), copywriting hygiene (no forbidden filler dashes or unverified ratings), and physical existence of every referenced screenshot and brand asset on disk.
- **FR-006**: The test suite MUST verify security and sanitization boundaries for official URL allowlisting (`isOfficialScanSakuUrl`), screenshot path validation (`isVerifiedScreenshotPath`), contact form field length boundaries, multiline control-character stripping, invalid categories, and safe `mailto:` URI length truncation (`fitEncodedBody`).
- **FR-007**: The test suite MUST verify GitHub release mapping, structured Markdown section parsing, explicit bilingual block extraction, latest-release summary preference (stable vs pre-release-only fallback), language heuristic accuracy, translation batching edge cases, and failure fallbacks.
- **FR-008**: The test architecture MUST cover three complementary layers (requiring explicit devDependency additions for DOM rendering and browser automation): (a) deterministic unit & route-contract tests across all `lib/` modules, `public/` assets, and SEO/discovery routes; (b) interactive UI component DOM tests covering contact form states, FAQ accordions, screenshot lightbox dialog, workflow tabs, release timeline, and QR/header controls; and (c) end-to-end browser tests verifying cross-locale routing, theme persistence, scroll progress reset, interactive workflows, and responsive layout (`0px` horizontal overflow) across mobile, tablet, and desktop viewports.
- **FR-009**: CI automation MUST execute linting, static type checking, and the unit + component DOM test suite automatically on every push and pull request, while end-to-end browser verification MUST be runnable locally via dedicated script and optionally triggered on demand (`workflow_dispatch`) in CI.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of pure utility, validation, content, SEO, and GitHub integration modules under `lib/`, discovery routes under `app/` (`sitemap`, `robots`, `llms.txt`, `llms-full.txt`), and primary interactive UI components have automated test coverage, complemented by full-route E2E browser smoke/responsive tests across `/id` and `/en`.
- **SC-002**: Unit, route-contract, and component DOM tests execute deterministically in offline environments and complete in under 10 seconds, while E2E browser tests run against a clean local server without relying on live third-party APIs.
- **SC-003**: Every known edge case—including URL spoofing prefixes, mailto length overflow, missing screenshot files, invalid locales/slugs, and failed external API responses—has an explicit regression test that passes.
- **SC-004**: Existing quality gates (linter, type checker, and unit + DOM test runner) pass automatically on every push/PR with zero warnings, zero errors, and zero skipped tests, while full E2E browser checks can be executed on demand before releases.

## Assumptions

- Tests must leave `process.env` and `globalThis.fetch` restored after each case so test order never affects results.
- Content accuracy rules prohibit fabricating app ratings, download counts, or unverified features inside test fixtures that assert real site data (synthetic mocks may only be used for isolated parser/API boundary tests).
- Static assets checked by integrity tests reside under `public/`.
