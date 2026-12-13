# Phase 0 Research: UI & UX Enhancements

**Feature**: `002-ui-ux-enhancements` | **Date**: 2026-12-13

## 1. QR Code SVG Generation (`uqr`)

- **Decision**: Use `uqr` (`renderSVG` / `encode`) to generate an inline `<svg>` QR code for `OFFICIAL_SITE_CONFIG.latestApkUrl` on `/[locale]/download`.
- **Rationale**:
  - Zero-dependency, ~4 KB TypeScript-native QR encoder that works cleanly in both React Server Components and Client Components without `<canvas>` or DOM APIs.
  - Produces crisp vector SVG modules that never blur on Retina/HiDPI screens, with explicit light quiet-zone (`bg-white p-3`) and dark foreground (`#0f172a`) so phone cameras scan reliably in both light and dark site themes.
- **Alternatives considered**:
  - `qrcode` (larger bundle + `@types/qrcode` needed + canvas-oriented defaults).
  - `qrcode.react` (client-only `<canvas>` / extra React wrapper).
  - Hand-rolled Reed-Solomon QR matrix generator (high bug risk, ~300+ lines of complex math).

## 2. Interactive 4-Stage Scan Workflow Tabs (`shadcn/ui` `Tabs` + Framer Motion)

- **Decision**: Install `shadcn/ui` `tabs` (`components/ui/tabs.tsx`, built on the already-installed `radix-ui` package) and compose `ScanWorkflowTabs` (`"use client"`) using `* as m from "framer-motion/m"` + `AnimatePresence mode="wait"`.
- **Rationale**:
  - `radix-ui` provides full WAI-ARIA `tablist` / `tab` / `tabpanel` semantics and Left/Right/Home/End keyboard navigation out of the box.
  - Wrapping active panel transitions in `AnimatePresence` + `m.div` (respecting `MotionConfig reducedMotion="user"`) delivers a smooth, visible stage change while keeping bundle size minimal (`LazyMotion strict`).
- **Alternatives considered**:
  - Custom `useState` button group (requires re-implementing ARIA roving tabindex and keyboard navigation).

## 3. Floating Back-to-Top Control (`BackToTopButton`)

- **Decision**: Create `components/ui/BackToTopButton.tsx` (`"use client"`) using `useScroll` / passive scroll threshold (`scrollY > 400`), `useRouteLoading()`, `useReducedMotion()`, and `shadcn/ui` `Button` (`variant="outline"`, `size="icon-lg"`) wrapped in `AnimatePresence` + `m.div`.
- **Rationale**:
  - `useRouteLoading()` ensures the button stays hidden during route-transition loading screens (`LoadingState`), preventing visual overlap.
  - Checking `reducedMotion` lets us pass `behavior: reducedMotion ? "instant" : "smooth"` to `window.scrollTo`.
  - Fixed positioning (`fixed right-4 bottom-5 z-40 sm:right-6 sm:bottom-6`) keeps it clear of footer/content and within safe tap-target bounds (`size-11`, `44x44px`).
- **Alternatives considered**:
  - Static footer "Top" link only (requires scrolling all the way down first, defeating the purpose on 5,000px–7,000px mobile pages).
