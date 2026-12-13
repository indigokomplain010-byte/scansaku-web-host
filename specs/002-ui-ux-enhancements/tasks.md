---

description: "Task list for 002-ui-ux-enhancements implementation"
---

# Tasks: UI & UX Enhancements

**Input**: Design documents from `/specs/002-ui-ux-enhancements/`  
**Prerequisites**: [plan.md](./plan.md), [spec.md](./spec.md), [research.md](./research.md), [data-model.md](./data-model.md), [ui-contracts.md](./contracts/ui-contracts.md), [quickstart.md](./quickstart.md)

**Organization**: Tasks are grouped by user story (`US1`, `US2`, `US3`) to enable independent implementation and verification.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (`US1`, `US2`, `US3`)

---

## Phase 1: Setup (Dependencies & UI Primitives)

**Purpose**: Install approved `uqr` dependency and add `shadcn/ui` `Tabs` primitive.

- [x] T001 Install `uqr` package via `pnpm add uqr` in `package.json` and `pnpm-lock.yaml`
- [x] T002 Add `shadcn/ui` `tabs` component via `pnpm dlx shadcn@latest add tabs -y` and fix `@/lib/utils` import if needed in `components/ui/tabs.tsx`

---

## Phase 2: Foundational (Types & Bilingual Content)

**Purpose**: Extend shared content types and bilingual datasets (`id` & `en`) per `data-model.md`.

- [x] T003 Define `ScanWorkflowStage` (`id`, `stepNumber`, `tabLabel`, `title`, `description`, `highlights`, `screenshotId`) and extend `SiteContent` (`home.workflowTitle`, `home.workflowSubtitle`, `home.workflowViewScreenshotLabel`, `home.workflowStages`, `downloadPage.qrTitle`, `downloadPage.qrDescription`) per `data-model.md` in `lib/content/types.ts`
- [x] T004 [P] Add verified Indonesian `home.workflowStages` (`ss-3`, `ss-4`, `ss-6`, `ss-8`) and `downloadPage` QR copy in `lib/content/id.ts`
- [x] T005 [P] Add verified English `home.workflowStages` (`ss-3`, `ss-4`, `ss-6`, `ss-8`) and `downloadPage` QR copy matching `id.ts` parity in `lib/content/en.ts`

**Checkpoint**: Foundation ready — user story implementation can proceed in parallel.

---

## Phase 3: User Story 1 - Quick Return to Top on Long Pages (Priority: P1) 🎯 MVP

**Goal**: Provide a floating Back-to-Top button across all localized pages when scrolled past `400px`, hidden during route loading.

**Independent Test**: Scroll past `400px` on `/id` or `/id/screenshots`, verify the floating button appears without overlapping or causing horizontal overflow, click it, and confirm scroll returns to top (`y = 0`).

- [x] T006 [P] [US1] Create `BackToTopButton` client component using `Button` (`shadcn/ui`), `ArrowUpIcon` (`lucide-react`), `useRouteLoading`, `useReducedMotion`, and `AnimatePresence` + `framer-motion/m` per `contracts/ui-contracts.md` in `components/ui/BackToTopButton.tsx`
- [x] T007 [US1] Mount `<BackToTopButton locale={locale} />` inside `RouteLoadingProvider` in `app/[locale]/layout.tsx`

**Checkpoint**: User Story 1 is functional and independently testable.

---

## Phase 4: User Story 2 - Desktop-to-Android QR Code on Download Page (Priority: P2)

**Goal**: Display a high-contrast, scannable inline SVG QR code on `/[locale]/download` for tablet/desktop viewports (`hidden sm:flex`), encoding `OFFICIAL_SITE_CONFIG.latestApkUrl`.

**Independent Test**: Open `/id/download` and `/en/download` at `1440x900` (light & dark themes) and `320x568`; verify QR renders cleanly on desktop inside a white quiet-zone box and stays hidden on mobile `320px`.

- [x] T008 [P] [US2] Create `ApkQrCode` component rendering an inline SVG QR code via `uqr` with white quiet-zone container and dark modules per `contracts/ui-contracts.md` in `components/ui/ApkQrCode.tsx`
- [x] T009 [US2] Render `<ApkQrCode>` inside the download card (`hidden sm:flex`) using `profile.latestApkUrl` and localized `downloadPage.qrTitle` / `downloadPage.qrDescription` in `app/[locale]/download/page.tsx`

**Checkpoint**: User Stories 1 and 2 work independently.

---

## Phase 5: User Story 3 - Interactive 4-Stage Scan Workflow Preview on Homepage (Priority: P3)

**Goal**: Present ScanSaku's verified 4-stage scanning workflow interactively on `/id` and `/en` using `shadcn/ui` `Tabs`, Framer Motion transitions, and real screenshots (`ss-3`, `ss-4`, `ss-6`, `ss-8`).

**Independent Test**: Open `/id` and `/en`, click and keyboard-navigate across all 4 workflow tabs, and confirm descriptions, highlights, and authentic screenshots switch smoothly with zero horizontal overflow at `320px`, `768px`, and `1440px`.

- [x] T010 [P] [US3] Create `ScanWorkflowTabs` client component using `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent` (`components/ui/tabs.tsx`), `AnimatePresence` + `framer-motion/m`, and `next/image` (`sizes="220px"`) per `contracts/ui-contracts.md` in `components/sections/ScanWorkflowTabs.tsx`
- [x] T011 [US3] Integrate `<ScanWorkflowTabs>` on the homepage below the feature highlights section (passing `content.home` workflow fields and `getScreenshots(locale)`) in `app/[locale]/page.tsx`

**Checkpoint**: All three user stories are implemented and independently testable.

---

## Phase 6: Polish & Cross-Cutting Verification

**Purpose**: Ensure content integrity parity, static checks, and cross-viewport browser verification pass.

- [x] T012 [P] Add assertions verifying `home.workflowStages` count (`4`), `id`/`stepNumber`/`screenshotId` parity between `id` and `en`, valid screenshot references, and absence of em-dashes (`—`) in `tests/content-integrity.test.ts`
- [x] T013 Run `rtk pnpm lint`, `rtk pnpm exec tsc --noEmit`, and `rtk pnpm test` and confirm zero errors
- [x] T014 Verify all 3 features in browser at `320x568`, `768x1024`, and `1440x900` (light & dark mode, keyboard navigation, zero horizontal overflow, zero console errors) per `specs/002-ui-ux-enhancements/quickstart.md`

---

## Dependencies & Execution Order

- **Phase 1 (Setup)**: T001, T002 can run immediately.
- **Phase 2 (Foundational)**: T003 -> T004, T005 (parallel) — blocks US1/US2/US3 content props.
- **Phase 3 (US1)**, **Phase 4 (US2)**, **Phase 5 (US3)**: Independent of each other once Phase 1 & Phase 2 complete; can be implemented in parallel or P1 -> P2 -> P3.
- **Phase 6 (Polish)**: Runs after US1–US3 are complete.

## Parallel Example

```text
# After T003 completes, run in parallel:
- T004 [US?] Indonesian content in lib/content/id.ts
- T005 [US?] English content in lib/content/en.ts
- T006 [US1] BackToTopButton in components/ui/BackToTopButton.tsx
- T008 [US2] ApkQrCode in components/ui/ApkQrCode.tsx
- T010 [US3] ScanWorkflowTabs in components/sections/ScanWorkflowTabs.tsx
```
