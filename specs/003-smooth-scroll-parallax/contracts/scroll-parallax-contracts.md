# UI & Provider Contracts: Smooth Damped Scroll & Layered Depth Parallax

**Feature**: `003-smooth-scroll-parallax` | **Date**: 2026-12-13

## 1. `SmoothScrollProvider` (`components/providers/SmoothScrollProvider.tsx`)

- **Mount point**: Inside `RouteLoadingProvider` in `app/[locale]/layout.tsx`.
- **Lenis lifecycle**:
  - Initializes only when `(pointer: fine)` is true and `(prefers-reduced-motion: reduce)` is false.
  - Dynamically reacts to `matchMedia` `change` events (destroys Lenis if reduced motion turns on; creates Lenis if turned off on fine-pointer desktop).
  - Ignores wheel/scroll events originating inside `textarea`, `[data-slot="dialog-content"]`, `[role="dialog"]`, or `[data-lenis-prevent]`.
  - Calls `lenis.stop()` whenever `isRouteLoading` is `true` OR `document.body.hasAttribute("data-scroll-locked")`; calls `lenis.start()` when cleared.

## 2. `HeroMotion` (`components/sections/HeroMotion.tsx`)

- **Exports**:
  - `HeroTextColumn`: Subtle upward parallax (`0 -> -16px` over `scrollY [0, 520]`) when reduced motion is off.
  - `HeroPhoneFrame`: Subtle downward parallax (`0 -> +22px` over `scrollY [0, 520]`) creating depth against `HeroTextColumn`.
  - `HeroScannerFrame`: Wraps the vector corner overlay inside `HeroSection` with independent gentle lift (`0 -> -10px` over `scrollY [0, 520]`).
- **Reduced motion**: All parallax motion values resolve to `0` when `useReducedMotion()` is `true`.

## 3. `ParallaxLayer` (`components/ui/ParallaxLayer.tsx`)

- **Props**: `{ children: ReactNode; offset?: number; className?: string }` (default `offset = 18`).
- **Behavior**: Tracks element scroll progress (`offset: ["start end", "end start"]`) and translates vertically `[offset, -offset]` on GPU (`y`) on both mobile and desktop; returns `0` when `useReducedMotion()` is `true`.

## 4. Consumer Synchronization

- **`BackToTopButton`** (`components/ui/BackToTopButton.tsx`): Uses `useSmoothScroll().scrollToTop(Boolean(reducedMotion))`.
- **`LocaleTemplate`** (`app/[locale]/template.tsx`): Uses `useSmoothScroll()` to immediately reset to top (or jump to hash) on mount/navigation.
- **`ContactForm`** (`components/sections/ContactForm.tsx`): Uses `useSmoothScroll().scrollToTarget(el, { immediate: reducedMotion, offset: -100 })` on validation failure.
