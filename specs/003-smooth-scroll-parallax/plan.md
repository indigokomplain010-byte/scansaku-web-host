# Implementation Plan: Smooth Damped Scroll & Layered Depth Parallax

**Branch**: `003-smooth-scroll-parallax` | **Date**: 2026-12-13 | **Spec**: [spec.md](./spec.md)

## Summary

Add balanced desktop damped inertial scrolling using `lenis` (active only on fine-pointer non-reduced-motion devices) and subtle GPU-composited layered depth parallax across the homepage hero (`HeroTextColumn`, `HeroPhoneFrame`, `HeroScannerFrame`) and screenshot preview cards (`ParallaxLayer`) on both mobile and desktop, fully synchronized with route transitions, `BackToTopButton`, `ContactForm` scroll-to-error, and Radix `Dialog` scroll locking.

## Technical Context

**Language/Version**: TypeScript 5 (strict), React 19.3.1, Next.js 16.5.1 (App Router)  
**Primary Dependencies**: `lenis` (new), `framer-motion` (`LazyMotion strict`, `useScroll`, `useTransform`, `useReducedMotion`)  
**Storage**: N/A  
**Testing**: `@rstest/core` (`rstest`), `oxlint --type-aware`, `tsc --noEmit`, live browser verification (`320x568`, `768x1024`, `1440x900`, plus `prefers-reduced-motion`)  
**Target Platform**: Web (desktop fine-pointer damped scroll; mobile + desktop parallax)  
**Project Type**: Next.js web application  
**Performance Goals**: 60fps GPU-only `transform` parallax, `< 5 KB` gzipped smooth scroll runtime, zero layout thrashing  
**Constraints**: No global scroll snapping, zero horizontal overflow at `320px`, preserve native mobile touch scroll and nested `<textarea>` / modal scrolling  
**Scale/Scope**: 1 new provider (`SmoothScrollProvider`), 1 reusable `ParallaxLayer` wrapper, Hero/Homepage parallax wiring, and 3 scroll consumers synced

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- **I. Product-Focused**: Pass — Highlights ScanSaku's hero phone mockup, scanner corner frame, and real app screenshots with depth motion.
- **II. Accuracy & Content Integrity**: Pass — Zero fabricated copy or mockups; uses existing verified screenshots.
- **III. User-Centric**: Pass — Respects native mobile touch and `prefers-reduced-motion`; avoids scroll hijacking or mandatory scroll-snapping traps.
- **IV. Responsive-First**: Pass — Verified from `320px` Mobile S through `1440px` Desktop with `overflow-x-clip` / `overflow-hidden`.
- **V. SEO-Friendly**: Pass — No semantic HTML or heading hierarchy altered; all content remains server-rendered.
- **VI. Maintainability**: Pass — Clean separation between `SmoothScrollProvider`, `HeroMotion`, and `ParallaxLayer`; English identifiers, Indonesian comments.
- **VII. Security & Performance**: Pass — GPU `transform` only, `lenis` auto-stops during loading/modals and skips coarse pointers.

*Post-Phase 1 Re-check*: All gates **PASS**.

## Project Structure

### Documentation (this feature)

```text
specs/003-smooth-scroll-parallax/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── scroll-parallax-contracts.md
└── tasks.md
```

### Source Code (repository root)

```text
app/
├── globals.css                                 # Lenis helper styles (height: auto)
└── [locale]/
    ├── layout.tsx                              # Mount SmoothScrollProvider
    ├── template.tsx                            # Sync route-change scroll reset with SmoothScroll
    └── page.tsx                                # Apply ParallaxLayer to screenshot preview cards

components/
├── providers/
│   └── SmoothScrollProvider.tsx                # Lenis provider + modal/loading/reduced-motion sync
├── sections/
│   ├── HeroMotion.tsx                          # HeroTextColumn, HeroPhoneFrame, HeroScannerFrame parallax
│   ├── HeroSection.tsx                         # Wrap scanner corner overlay in HeroScannerFrame
│   └── ContactForm.tsx                         # Sync error scrollIntoView with useSmoothScroll
└── ui/
    ├── BackToTopButton.tsx                     # Use useSmoothScroll().scrollToTop
    └── ParallaxLayer.tsx                       # Reusable scroll-progress parallax wrapper
```

**Structure Decision**: Reuse the existing `components/providers`, `components/ui`, and `components/sections` layout cleanly with minimal surface area and zero bloated abstractions.

## Complexity Tracking

No constitution violations.
