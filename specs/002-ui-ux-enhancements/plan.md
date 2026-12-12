# Implementation Plan: UI & UX Enhancements

**Branch**: `002-ui-ux-enhancements` | **Date**: 2026-12-13 | **Spec**: [spec.md](./spec.md)

## Summary

Add three focused UI & UX enhancements to `scansaku-web`:
1. A floating **Back-to-Top** button (`BackToTopButton`) across localized pages that appears after scrolling past `400px` and hides during route loading.
2. A **Desktop-to-Android QR Code** (`ApkQrCode`) on `/[locale]/download` encoded via `uqr` as a crisp inline SVG, hidden on mobile (`hidden sm:flex`) and high-contrast in both light and dark modes.
3. An **Interactive 4-Stage Scan Workflow** showcase (`ScanWorkflowTabs`) on the homepage (`/[locale]`) using `shadcn/ui` `Tabs` and Framer Motion transitions backed by verified bilingual content and authentic screenshots (`ss-3`, `ss-4`, `ss-6`, `ss-8`).

## Technical Context

**Language/Version**: TypeScript 5 (strict), React 19.3.1, Next.js 16.5.1 (App Router)  
**Primary Dependencies**: `framer-motion` (`LazyMotion strict`), `radix-ui` (`shadcn/ui` `Tabs`, `Button`), `lucide-react`, `uqr` (new, zero-dep QR SVG encoder)  
**Storage**: N/A (static bilingual content modules `lib/content/id.ts`, `lib/content/en.ts`)  
**Testing**: `@rstest/core` (`rstest`), `oxlint --type-aware`, `tsc --noEmit`, live browser verification (`320x568`, `768x1024`, `1440x900`)  
**Target Platform**: Static-first web (Mobile S `320px` through Desktop `1440px+`)  
**Project Type**: Next.js web application  
**Performance Goals**: Zero layout shift on tab switch, `< 5 KB` added client/QR logic, `LazyMotion strict` preserved  
**Constraints**: Bilingual parity (`id`/`en`), verified ScanSaku facts & real screenshots only, no horizontal overflow at `320px`, `< 500` lines per file  
**Scale/Scope**: 3 new focused UI components + localized content & homepage/download/layout integration

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- **I. Product-Focused**: Pass — All 3 enhancements directly support discovering ScanSaku's scanning workflow and installing the Android APK.
- **II. Accuracy & Content Integrity**: Pass — Workflow stages map strictly to verified features and real screenshots (`ss-3`, `ss-4`, `ss-6`, `ss-8`); QR code encodes `OFFICIAL_SITE_CONFIG.latestApkUrl`.
- **III. User-Centric**: Pass — Reduces scroll fatigue on long pages, bridges Desktop-to-Android download, and clarifies app flow interactively.
- **IV. Responsive-First**: Pass — Verified from `320px` Mobile S to `1440px` Desktop; QR hidden below `sm`; tabs wrap/grid cleanly without horizontal overflow.
- **V. SEO-Friendly**: Pass — Workflow text and headings remain indexable semantic HTML; no client-only hiding of critical SEO copy.
- **VI. Maintainability**: Pass — Modular components (`BackToTopButton`, `ApkQrCode`, `ScanWorkflowTabs`), typed `ScanWorkflowStage` in `lib/content/types.ts`, English identifiers, Indonesian comments.
- **VII. Security & Performance**: Pass — `uqr` is zero-dependency pure TypeScript; `BackToTopButton` and `ScanWorkflowTabs` use `framer-motion/m` inside `LazyMotion strict`.

*Post-Phase 1 Re-check*: All gates remain **PASS** with zero violations.

## Project Structure

### Documentation (this feature)

```text
specs/002-ui-ux-enhancements/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── ui-contracts.md
└── tasks.md             # Created by /speckit-tasks
```

### Source Code (repository root)

```text
app/[locale]/
├── layout.tsx                   # Mount BackToTopButton
├── page.tsx                     # Mount ScanWorkflowTabs
└── download/page.tsx            # Mount ApkQrCode inside download card

components/
├── ui/
│   ├── tabs.tsx                 # shadcn/ui Tabs primitive
│   ├── BackToTopButton.tsx      # Floating Back-to-Top button
│   └── ApkQrCode.tsx            # Inline SVG QR generator using uqr
└── sections/
    └── ScanWorkflowTabs.tsx     # Interactive 4-stage workflow showcase

lib/content/
├── types.ts                     # ScanWorkflowStage + home/download fields
├── id.ts                        # Indonesian workflow stages & QR copy
└── en.ts                        # English workflow stages & QR copy

tests/
└── content-integrity.test.ts    # Verify workflowStages parity & screenshotId links
```

**Structure Decision**: Follow the existing Next.js App Router + `components/ui` + `components/sections` + `lib/content` modular architecture with all files well under 500 lines.

## Complexity Tracking

No constitution violations.
