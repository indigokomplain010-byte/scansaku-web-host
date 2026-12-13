---

description: "Task list for 003-smooth-scroll-parallax implementation"
---

# Tasks: Smooth Damped Scroll & Layered Depth Parallax

**Input**: Design documents from `/specs/003-smooth-scroll-parallax/`  
**Prerequisites**: [plan.md](./plan.md), [spec.md](./spec.md), [research.md](./research.md), [data-model.md](./data-model.md), [scroll-parallax-contracts.md](./contracts/scroll-parallax-contracts.md), [quickstart.md](./quickstart.md)

## Format: `[ID] [P?] [Story] Description`

---

## Phase 1: Setup (Dependency & CSS Foundation)

- [x] T001 Install `lenis` package via `pnpm add lenis` in `package.json` and `pnpm-lock.yaml`
- [x] T002 Add recommended `html.lenis, html.lenis body { height: auto; }` and `.lenis.lenis-smooth` styles in `app/globals.css`

---

## Phase 2: User Story 1 & 3 Foundation - Smooth Damped Scroll & Sync (Priority: P1 / P3) 🎯 MVP

**Goal**: Provide balanced desktop fine-pointer damped scrolling (`lerp: 0.085`, `wheelMultiplier: 0.9`) while keeping mobile touch natural and syncing route transitions, Back-to-Top, form error scrolling, and modal locks.

**Independent Test**: On desktop (`1440x900`), verify `lenis` is active, scrolls smoothly, pauses when a modal opens or route loads, resets to top on route change, and stays inactive on touch/reduced-motion.

- [x] T003 [US1] Create `SmoothScrollProvider` and `useSmoothScroll` hook (`lerp: 0.085`, `wheelMultiplier: 0.9`, `(pointer: fine)` & `!prefers-reduced-motion` gating, nested scroll `prevent` filter, `MutationObserver` modal lock sync, `isRouteLoading` sync) per `contracts/scroll-parallax-contracts.md` in `components/providers/SmoothScrollProvider.tsx`
- [x] T004 [US1] Mount `<SmoothScrollProvider>` inside `<RouteLoadingProvider>` in `app/[locale]/layout.tsx`
- [x] T005 [P] [US3] Update `BackToTopButton` to call `useSmoothScroll().scrollToTop(Boolean(reducedMotion))` in `components/ui/BackToTopButton.tsx`
- [x] T006 [P] [US3] Update `LocaleTemplate` to sync route-change top/hash scrolling via `useSmoothScroll()` in `app/[locale]/template.tsx`
- [x] T007 [P] [US3] Update `ContactForm` error focus scroll to use `useSmoothScroll().scrollToTarget()` in `components/sections/ContactForm.tsx`

---

## Phase 3: User Story 2 - Layered Depth Parallax on Homepage Hero & Preview Strip (Priority: P2)

**Goal**: Add subtle GPU-composited vertical parallax to Hero text, Hero phone frame, scanner corner overlay, and homepage screenshot preview cards across mobile and desktop while respecting `prefers-reduced-motion`.

**Independent Test**: Scroll `/id` and `/en` at `320x568` and `1440x900` and observe layered vertical depth motion with `0px` horizontal overflow and `0` displacement under reduced motion.

- [x] T008 [P] [US2] Upgrade `HeroTextColumn`, `HeroPhoneFrame`, and add `HeroScannerFrame` with `useScroll` + `useTransform` vertical parallax (disabled under `useReducedMotion`) per `contracts/scroll-parallax-contracts.md` in `components/sections/HeroMotion.tsx`
- [x] T009 [P] [US2] Create reusable `ParallaxLayer` component (`useScroll` + `useTransform`, `useReducedMotion` guard) per `contracts/scroll-parallax-contracts.md` in `components/ui/ParallaxLayer.tsx`
- [x] T010 [US2] Wrap scanner corner SVG in `<HeroScannerFrame>` and add `overflow-hidden` / `overflow-x-clip` safeguard on Hero `<section>` in `components/sections/HeroSection.tsx`
- [x] T011 [US2] Wrap homepage `previewScreenshots` cards with alternating `<ParallaxLayer offset={...}>` inside an `overflow-x-clip` section in `app/[locale]/page.tsx`

---

## Phase 4: Polish & Cross-Cutting Verification

- [x] T012 Run `rtk pnpm lint`, `rtk pnpm exec tsc --noEmit`, and `rtk pnpm test` and confirm zero errors
- [x] T013 Verify smooth damped scroll, Back-to-Top sync, modal lock pause, textarea inner scroll, Hero/preview parallax, reduced-motion, and `0px` horizontal overflow at `320x568` and `1440x900` in browser per `specs/003-smooth-scroll-parallax/quickstart.md`
