# Data Model: Test Coverage Matrix & Fixtures

**Feature**: `004-comprehensive-test-suite` | **Date**: 2026-12-13

## Core Entities

### 1. TestSuiteLayer
Represents each execution tier of the testing pyramid.

| Field | Type / Constraint | Description |
|-------|-------------------|-------------|
| `name` | `"unit" \| "dom" \| "e2e"` | Logical test layer |
| `runner` | `"rstest" \| "playwright"` | Execution tool |
| `environment` | `"node" \| "jsdom" \| "chromium"` | Runtime context |
| `networkPolicy` | `"mocked-offline" \| "localhost-only"` | External API isolation rule |
| `ciTrigger` | `"push-pr" \| "workflow_dispatch"` | GitHub Actions execution policy |

### 2. SEO & Discovery Coverage Matrix
Maps every discovery module/route verified by `tests/seo-and-discovery.test.ts`.

| Target | Positive Assertions | Negative / Edge Assertions |
|--------|---------------------|----------------------------|
| `getSiteUrl()` | Precedence: `NEXT_PUBLIC_SITE_URL` > `VERCEL_PROJECT_PRODUCTION_URL` > default | Trailing slashes & surrounding whitespace stripped; env restored after test |
| `buildPageMetadata(locale, pageKey)` | All `9` `PageKey` values × `2` locales (`id`, `en`); canonical, `hreflang`, OG image URL | `home` uses `{ absolute: title }` while subpages return plain title string |
| `buildUseCaseMetadata(locale, slug)` | Valid `id` & `en` slugs produce matched pair `languages` & `article` OG type | Unknown slug returns `{}` safely |
| `sitemap()` | `24` URLs (`9` core × `2` + `3` use-cases × `2`), valid `alternates.languages` | Root `/` redirect URL excluded |
| `robots()` | `allow: "/"`, `userAgent: "*"`, absolute `sitemap.xml` URL | Matches active `getSiteUrl()` |
| `llms.txt` & `llms-full.txt` | HTTP `200`, `text/plain` headers, valid markdown URLs, dynamic release version | Falls back to `1.0` when release fetch fails |

### 3. Security & Sanitization Boundary Matrix
Maps adversarial and boundary inputs verified in `tests/url-security.test.ts` and `tests/contact-validation.test.ts`.

| Function | Boundary / Adversarial Inputs | Expected Outcome |
|----------|-------------------------------|------------------|
| `isOfficialScanSakuUrl(url)` | Lookalike domain (`ScanSaku.evil.com`), HTTP non-TLS, unparseable string, `mailto:` comma/CRLF injection | Returns `false` |
| `isVerifiedScreenshotPath(src)` | `/images/screenshot/../secret.png`, `/images/other/a.png`, `.svg` / `.html` extension | Returns `false` |
| `validateContactForm(raw, locale)` | `name` lengths `1, 2, 80, 81`; `subject` `2, 3, 120, 121`; `message` `9, 10, 2000, 2001`; invalid category; null/control bytes | Rejects out-of-range with localized error, accepts inclusive boundary lengths |
| `buildContactMailtoUri(input)` | `2000`-char ASCII and multi-byte/emoji messages | Output length `<= 1850`, valid `decodeURIComponent` with zero broken `%XX` tokens |

### 4. Interactive Component & E2E Viewport Matrix

| Viewport Preset | Dimensions | Target Checks |
|-----------------|------------|---------------|
| `mobile-s` | `320x568` | `0px` horizontal overflow, mobile drawer menu, stacked CTA/textarea wrapping, hidden QR code |
| `tablet` | `768x1024` | `0px` horizontal overflow, workflow tabs sticky layout, QR visible on download page |
| `desktop` | `1440x900` | `0px` horizontal overflow, header nav links, scroll progress reset on navigation, zero console/HTTP errors |
