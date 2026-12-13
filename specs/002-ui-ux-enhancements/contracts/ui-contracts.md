# UI Component Contracts: UI & UX Enhancements

**Feature**: `002-ui-ux-enhancements` | **Date**: 2026-12-13

## 1. `BackToTopButton` (`components/ui/BackToTopButton.tsx`)

- **Props**: `{ locale: Locale }`
- **Visibility**:
  - Hidden when `window.scrollY <= 400`
  - Hidden when `useRouteLoading().isRouteLoading === true`
- **Accessibility**:
  - `aria-label`: `"Kembali ke atas"` (`id`) / `"Back to top"` (`en`)
  - Minimum tap target `44x44px` (`size-11`)
- **Action**: Calls `window.scrollTo({ top: 0, left: 0, behavior: reducedMotion ? "instant" : "smooth" })`.

## 2. `ApkQrCode` (`components/ui/ApkQrCode.tsx`)

- **Props**: `{ url: string; title: string; description: string }`
- **Responsive Rule**: Hidden on narrow mobile (`hidden sm:flex`), visible from `sm` (`640px`) upward.
- **Visual & Contrast Rule**:
  - Renders an inline SVG QR code generated from `url` via `uqr`.
  - Always uses a white quiet-zone container (`bg-white p-3 rounded-xl border border-border`) and dark modules (`#0f172a`) so scannability is preserved in both light and dark modes.
  - Includes `role="img"` and `aria-label={title}` on the QR wrapper.

## 3. `ScanWorkflowTabs` (`components/sections/ScanWorkflowTabs.tsx`)

- **Props**:
  - `locale: Locale`
  - `title: string`
  - `subtitle: string`
  - `viewScreenshotLabel: string`
  - `stages: ScanWorkflowStage[]`
  - `screenshots: ScreenshotAsset[]`
- **Behavior**:
  - Uses `shadcn/ui` `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent`.
  - Default active tab is `stages[0].id`.
  - Tab list wraps cleanly on 320px (`flex-wrap` or responsive grid `grid-cols-2 sm:grid-cols-4`) so there is zero horizontal overflow.
  - Active panel displays stage description, `highlights` list, link to `/${locale}/screenshots#${stage.screenshotId}`, and the matching `next/image` screenshot (`sizes="220px"`).
