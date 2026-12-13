# Phase 0 Research: Smooth Damped Scroll & Layered Depth Parallax

**Feature**: `003-smooth-scroll-parallax` | **Date**: 2026-12-13

## 1. Desktop Damped Smooth Scroll (`lenis`)

- **Decision**: Use `lenis` mounted in a dedicated `SmoothScrollProvider` inside `app/[locale]/layout.tsx`, enabled dynamically only when `(pointer: fine)` matches and `(prefers-reduced-motion: reduce)` does not match.
- **Rationale**:
  - `lenis` provides natural mouse-wheel and trackpad inertial damping (`lerp: 0.085`, `wheelMultiplier: 0.9`, `smoothWheel: true`) without replacing native scrollbars (`overflow` remains native `window.scrollY`), so Framer Motion `useScroll`, `ScrollProgress`, and `Reveal` (`whileInView`) continue working seamlessly.
  - Exposes `lenis.stop()`, `lenis.start()`, `lenis.scrollTo()`, and `prevent` filtering for nested scrollable controls (`textarea`, `[role="dialog"]`).
- **Alternatives considered**:
  - Pure CSS `scroll-behavior: smooth` (applies only to anchor jumps, does not damp mouse-wheel scrolling).
  - Custom `wheel` event interceptor from scratch (prone to trackpad momentum bugs, nested container traps, and accessibility regressions).

## 2. Layered Depth Parallax (`framer-motion/m` + `useScroll`/`useTransform`)

- **Decision**: Use `useScroll` and `useTransform` from `framer-motion` driving GPU-only `transform` (`y`, `scale`) on `* as m from "framer-motion/m"` inside `LazyMotion strict`, gated by `useReducedMotion()`.
- **Rationale**:
  - `HeroTextColumn`, `HeroPhoneFrame`, and `HeroScannerFrame` sit at `y = 0`, so mapping `scrollY` across `[0, 520]` creates immediate, zero-jitter vertical separation (`-16px`, `+22px`, `-10px`) without layout thrashing.
  - Homepage screenshot preview cards use `useScroll({ target: ref, offset: ["start end", "end start"] })` with subtle staggered offsets (`12px` and `22px` travel) inside an `overflow-x-clip` section so mobile `320px` never clips or overflows horizontally.
- **Alternatives considered**:
  - `background-attachment: fixed` (broken/janky on iOS Safari and unsupported for multi-layer `next/image` cards).

## 3. Lifecycle & Modal Synchronization

- **Decision**: Export `useSmoothScroll()` from `SmoothScrollProvider` with `scrollToTop` and `scrollToTarget`, auto-pause Lenis via `useRouteLoading().isRouteLoading` and a `MutationObserver` watching `document.body` `data-scroll-locked` (Radix Dialog scroll lock), and sync `BackToTopButton`, `LocaleTemplate`, and `ContactForm`.
- **Rationale**: Prevents background page scrolling while `ScreenshotGallery` `Dialog` is open or while `LocaleTemplate` renders `LoadingState`, and ensures route-change instant top resets cancel residual scroll momentum.
