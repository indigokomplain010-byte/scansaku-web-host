# Contracts: Test Commands, Setup & CI Workflows

**Feature**: `004-comprehensive-test-suite` | **Date**: 2026-12-13

## 1. NPM Scripts Contract (`package.json`)

| Script | Command | Purpose |
|--------|---------|---------|
| `test` | `rstest` | Runs both `unit` (`node`) and `dom` (`jsdom`) projects deterministically offline |
| `test:unit` | `rstest --project unit` | Runs pure TypeScript unit and route-contract tests only |
| `test:dom` | `rstest --project dom` | Runs React Testing Library component tests only |
| `test:e2e` | `playwright test` | Runs Playwright Chromium E2E suite against localhost server |
| `lint` | `oxlint --type-aware` | Verifies source and test files (0 warnings, 0 errors) |
| `typecheck` | `tsc --noEmit` | Verifies strict TypeScript types across source and tests |

## 2. Rstest Multi-Project Contract (`rstest.config.mts`)

- **Project `unit`**:
  - `testEnvironment: "node"`
  - `include: ["tests/*.test.ts"]`
  - Path alias `@` -> project root
- **Project `dom`**:
  - `testEnvironment: "jsdom"`
  - `include: ["tests/components/**/*.test.tsx"]`
  - `setupFiles: ["tests/setup-dom.ts"]`
  - Path alias `@` -> project root

## 3. DOM Setup Stub Contract (`tests/setup-dom.ts`)

Must register `@testing-library/jest-dom/vitest` (or Rstest-compatible matchers / `@testing-library/jest-dom`) and clean up `cleanup()` after each test, while stubbing:
- `window.matchMedia`, `ResizeObserver`, `IntersectionObserver`, `window.scrollTo`
- `next/image` (standard `<img>` without Next loader errors)
- `next/link` (standard `<a>`)
- `next/navigation` (`usePathname`, `useRouter`, `useParams` configurable per test)

## 4. Playwright E2E Contract (`playwright.config.ts`)

- `testDir: "./tests/e2e"`
- `baseURL: "http://localhost:3000"`
- `timeout: 30000` per test and `webServer.timeout: 120000` so cold SSR/fallback cycles never cause premature timeouts
- `webServer`: starts local Next.js server (`pnpm exec next start -H localhost -p 3000` in CI after `pnpm build`, or `pnpm exec next dev -H localhost -p 3000` locally) with `reuseExistingServer: !process.env.CI`
- Captures `pageerror`, `console` errors, and `response.status() >= 400` failures across tests

## 5. GitHub Actions CI Contract

- **`.github/workflows/ci.yml`**:
  - Triggers: `push` (`main`), `pull_request` (`main`)
  - Steps: checkout -> pnpm `12` -> Node `22` -> `pnpm install --frozen-lockfile` -> `pnpm lint` -> `pnpm typecheck` -> `pnpm test`
- **`.github/workflows/e2e.yml`**:
  - Triggers: `workflow_dispatch`
  - Steps: checkout -> pnpm `12` -> Node `22` -> `pnpm install --frozen-lockfile` -> `pnpm exec playwright install --with-deps chromium` -> `pnpm build` -> `pnpm test:e2e`
