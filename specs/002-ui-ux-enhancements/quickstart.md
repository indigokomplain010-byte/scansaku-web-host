# Quickstart & Validation Guide: UI & UX Enhancements

**Feature**: `002-ui-ux-enhancements` | **Date**: 2026-12-13

## Prerequisites

- Install dependencies:
  - `pnpm add uqr`
  - `pnpm dlx shadcn@latest add tabs -y`

## Automated Verification Commands

```powershell
rtk pnpm lint
rtk pnpm exec tsc --noEmit
rtk pnpm test
```

Expected: `0` lint warnings/errors, `0` TypeScript errors, all tests in `tests/contact-validation.test.ts` and `tests/content-integrity.test.ts` pass.

## Browser Verification Scenarios

1. **Back-to-Top (`/id`, `/id/screenshots`)**:
   - At `y = 0`, confirm Back-to-Top button is not visible.
   - Scroll down past `600px` and confirm the button appears in the bottom-right corner without overlapping text or causing horizontal overflow at `320px`.
   - Click the button and confirm the viewport returns to `y = 0`.
2. **Desktop APK QR Code (`/id/download`, `/en/download`)**:
   - At `320x568`, confirm the QR block is hidden (`display: none`).
   - At `1440x900` (both light and dark mode), confirm the SVG QR code renders cleanly inside a white quiet-zone box next to the download CTA.
3. **Interactive Scan Workflow Tabs (`/id`, `/en`)**:
   - Switch between all 4 tabs via click and Left/Right Arrow keys.
   - Confirm the stage content and real ScanSaku screenshot (`ss-3`, `ss-4`, `ss-6`, `ss-8`) update with zero layout shift or horizontal overflow at `320x568`, `768x1024`, and `1440x900`.
