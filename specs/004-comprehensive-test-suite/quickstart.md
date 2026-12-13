# Quickstart Validation Guide: Comprehensive Automated Test Suite

**Feature**: `004-comprehensive-test-suite` | **Date**: 2026-12-13

## Prerequisites

- Node.js `22+` and `pnpm` `12+`
- Approved devDependencies installed (`@testing-library/react`, `@testing-library/user-event`, `@testing-library/jest-dom`, `jsdom`, `@playwright/test`)
- Chromium installed for E2E tests (`pnpm exec playwright install chromium`)

## Validation Steps

1. **Static Verification**:
   - Run `pnpm lint` (`oxlint --type-aware`) -> expect `0` warnings and `0` errors across source, config, and test files.
   - Run `pnpm typecheck` (`tsc --noEmit`) -> expect exit code `0`.

2. **Unit, Route-Contract & Component DOM Tests**:
   - Run `pnpm test` -> verifies `unit` (`tests/*.test.ts`) and `dom` (`tests/components/**/*.test.tsx`) offline with zero skipped tests.
   - Run `pnpm test:unit` or `pnpm test:dom` independently to verify multi-project isolation.

3. **End-to-End Browser Verification**:
   - Ensure `pnpm build` succeeds (or run against dev/production server via Playwright `webServer`).
   - Run `pnpm test:e2e` -> verifies `/id` and `/en` navigation, interactive UI controls, theme/language persistence, scroll progress reset, `0` console/HTTP errors, and `0px` horizontal overflow across `320x568`, `768x1024`, and `1440x900`.

4. **CI Configuration Check**:
   - Confirm `.github/workflows/ci.yml` defines lint, typecheck, and `pnpm test` on `push`/`pull_request`.
   - Confirm `.github/workflows/e2e.yml` defines manual `workflow_dispatch` E2E execution.
