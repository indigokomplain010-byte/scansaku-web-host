---
description: "Task list for ScanSaku Official Website (scansaku-web)"
---

# Tasks: Website Resmi ScanSaku (`scansaku-web`)

**Input**: Design documents from `/specs/001-scansaku-official-website/`  
**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/routes-and-seo.md`, `contracts/content-and-ui-contracts.md`, `quickstart.md`

**Organization**: Tasks are grouped by user story (P1 → P2 → P3) so each story can be implemented, tested, and verified independently.

## Format: `[ID] [P?] [Story?] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Maps task to user story (`US1`–`US6`)
- Exact file paths included in every task description

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project configuration, design tokens, security headers, and test runner readiness without breaking existing setup.

- [x] T001 Configure ScanSaku brand color tokens (`#2563EB` primary, `#3DDC84` Android accent, light/dark surfaces) in `app/globals.css`
- [x] T002 [P] Configure security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`) in `next.config.ts`
- [x] T003 [P] Verify and configure Vitest test runner (`vitest.config.ts` and `devDependencies` in `package.json`) for `npm run test`
- [x] T004 [P] Copy verified `docs/logo.svg` to `public/images/scansaku-logo.svg`, wire existing `public/favicon/` icons and `site.webmanifest` in `app/layout.tsx`, and verify existing 10 real screenshots in `public/images/screenshot/ss-1.webp`–`ss-10.webp`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core types, URL allowlist, bilingual structured content (`id`/`en`), SEO helpers, and shared layout components required by all user stories.

**⚠️ CRITICAL**: No user story page work can begin until this phase is complete.

- [x] T005 Define TypeScript domain interfaces (`Locale`, `ApplicationProfile`, `FeatureCategory`, `FeatureItem`, `ScreenshotAsset`, `ReleaseNote`, `GuideStep`, `FaqItem`, `PrivacySection`) citing `data-model.md` in `lib/content/types.ts`
- [x] T006 [P] Implement official URL allowlist validator (`github.com/Arxy-Wins/ScanSaku`, `trakteer.id/zqib81jggendbvumrcyu`, `mailto:scansaku.official@gmail.com`) in `lib/validation/urls.ts`
- [x] T007 [P] Create shared verified app constants (`ApplicationProfile.name`, `ApplicationProfile.repoUrl`, `ApplicationProfile.releasesUrl`, `ApplicationProfile.latestApkUrl`, `ApplicationProfile.issuesUrl`, `ApplicationProfile.supportEmail`, `ApplicationProfile.donationUrl` per `data-model.md`) in `lib/content/site-config.ts`
- [x] T008 Author complete Indonesian content (`ApplicationProfile`, `FeatureCategory`, `ScreenshotAsset` referencing `/images/screenshot/ss-1.webp`–`ss-10.webp`, `ReleaseNote`, `GuideStep`, `FaqItem`, `PrivacySection` per `data-model.md`) in `lib/content/id.ts`
- [x] T009 [P] Author complete English content with strict bilingual parity to `id.ts` (citing `data-model.md`) in `lib/content/en.ts`
- [x] T010 Create `getContent(locale)` and `isValidLocale` helper in `lib/content/index.ts`
- [x] T011 [P] Implement per-route SEO metadata builder (`title`, `description`, `alternates.canonical`, `alternates.languages`, `openGraph`) in `lib/seo/metadata.ts`
- [x] T012 [P] Implement factual JSON-LD `SoftwareApplication` generator (excluding unverified `aggregateRating` or user counts) in `lib/seo/json-ld.ts`
- [x] T013 [P] Create reusable UI primitives (`SectionHeader`, `Badge`, `OfficialCtaButton`) in `components/ui/SectionHeader.tsx`, `components/ui/Badge.tsx`, and `components/ui/OfficialCtaButton.tsx`
- [x] T014 [P] Build `LanguageSwitcher` client component, `SiteHeader` (desktop + mobile menu), and `SiteFooter` in `components/layout/LanguageSwitcher.tsx`, `components/layout/SiteHeader.tsx`, and `components/layout/SiteFooter.tsx`
- [x] T015 Implement root redirect `/` → `/id` in `app/page.tsx` and `[locale]` layout (`generateStaticParams`, skip-to-content link, `SiteHeader`, `SiteFooter`) in `app/[locale]/layout.tsx`
- [x] T016 [P] Implement `app/sitemap.ts` and `app/robots.ts` covering all 18 bilingual routes

**Checkpoint**: Foundation ready — user story implementation can now proceed in parallel.

---

## Phase 3: User Story 1 - Memahami Nilai Aplikasi & Mengunduh ScanSaku Secara Resmi (Priority: P1) 🎯 MVP

**Goal**: Pengunjung mendarat di Homepage, memahami nilai produk ScanSaku, dan mengunduh APK resmi melalui Download Page dalam maksimal 2 klik dengan informasi syarat perangkat & keamanan yang jelas.

**Independent Test**: Buka `/id` (dan `/en`), klik CTA Download utama menuju `/id/download`, verifikasi tautan APK resmi GitHub Releases, syarat `Android 10+` & `64-bit (arm64)`, serta fallback jujur saat versi/ukuran belum tersedia.

- [x] T017 [P] [US1] Build `HeroSection` component (app name, tagline, description, logo, optional real screenshot preview, Download CTA) in `components/sections/HeroSection.tsx`
- [x] T018 [P] [US1] Build `FeatureHighlightGrid` component supporting summary mode (Homepage) and full mode (Features page) in `components/sections/FeatureHighlightGrid.tsx`
- [x] T019 [US1] Implement Homepage (`/[locale]`) combining `HeroSection`, `FeatureHighlightGrid` summary, privacy highlights, and factual JSON-LD in `app/[locale]/page.tsx`
- [x] T020 [US1] Implement Download Page (`/[locale]/download`) displaying `ApplicationProfile.iconPath`, `ApplicationProfile.minAndroidVersion`, `ApplicationProfile.architecture`, `ApplicationProfile.latestApkUrl`, `ApplicationProfile.releasesUrl`, honest fallback for nullable `ApplicationProfile.latestVersion` and `ApplicationProfile.apkSizeLabel` (citing `data-model.md`), plus security & install instructions in `app/[locale]/download/page.tsx`

**Checkpoint**: User Story 1 (MVP) is independently functional and testable.

---

## Phase 4: User Story 2 - Menjelajahi Fitur Lengkap & Galeri Screenshot Asli (Priority: P1)

**Goal**: Pengunjung menelusuri seluruh 4 kategori fitur nyata ScanSaku dan melihat galeri screenshot asli yang responsif dengan pratinjau lightbox.

**Independent Test**: Buka `/id/features` dan `/id/screenshots` (serta versi `/en`), verifikasi 4 kategori fitur sesuai README, uji buka/tutup lightbox screenshot dengan klik & keyboard (`Escape`), dan verifikasi empty-state jujur bila `screenshots.length === 0`.

- [x] T021 [US2] Implement App Features page (`/[locale]/features`) rendering all 4 `FeatureCategory` groups (`scan`, `edit`, `share`, `organize`) and optional `FeatureItem.screenshotId` references (citing `data-model.md`) in `app/[locale]/features/page.tsx`
- [x] T022 [P] [US2] Build keyboard-accessible `ScreenshotGallery` client component with lightbox preview and empty-state fallback (`screenshots.length === 0`) citing `ScreenshotAsset.src`, `ScreenshotAsset.alt`, `ScreenshotAsset.width`, `ScreenshotAsset.height`, and `ScreenshotAsset.order` (`data-model.md`) in `components/sections/ScreenshotGallery.tsx`
- [x] T023 [US2] Implement App Screenshots page (`/[locale]/screenshots`) in `app/[locale]/screenshots/page.tsx`

**Checkpoint**: User Stories 1 and 2 are both independently functional.

---

## Phase 5: User Story 3 - Mempelajari Cara Penggunaan, FAQ, & Pemecahan Masalah (Priority: P2)

**Goal**: Pengguna baru dan aktif mendapatkan panduan instalasi APK, tutorial 4 langkah penggunaan ScanSaku, serta FAQ & troubleshooting.

**Independent Test**: Buka `/id/how-to-use` (dan `/en/how-to-use`), verifikasi langkah instalasi APK, 4 langkah penggunaan utama, dan buka/tutup item FAQ dengan keyboard/klik.

- [x] T024 [P] [US3] Build `GuideStepsList` component rendering `GuideStep.group` (`install` and `usage`), `GuideStep.stepNumber`, and `GuideStep.tip` (citing `data-model.md`) in `components/sections/GuideStepsList.tsx`
- [x] T025 [P] [US3] Build `FaqAccordion` client component grouped by `FaqItem.category` (`install`, `usage`, `privacy`, `troubleshooting` per `data-model.md`) in `components/sections/FaqAccordion.tsx`
- [x] T026 [US3] Implement How To Use page (`/[locale]/how-to-use`) in `app/[locale]/how-to-use/page.tsx`

**Checkpoint**: User Story 3 is independently functional.

---

## Phase 6: User Story 4 - Meninjau Informasi Aplikasi, Kebijakan Privasi, & Riwayat Pembaruan (Priority: P2)

**Goal**: Pengunjung dapat memverifikasi profil resmi aplikasi, transparansi kebijakan privasi (tanpa internet, hanya kamera, penyimpanan lokal), serta riwayat pembaruan rilis resmi.

**Independent Test**: Buka `/id/about`, `/id/privacy`, dan `/id/updates` (serta `/en/*`), verifikasi konsistensi fakta terhadap `README-ScanSaku.md` tanpa klaim atau identitas developer fiktif.

- [x] T027 [P] [US4] Build `ReleaseTimeline` component rendering `ReleaseNote.version`, `ReleaseNote.releaseDate`, `ReleaseNote.releaseUrl`, `ReleaseNote.apkSizeLabel` and honest empty-state link to `releasesUrl` (citing `data-model.md`) in `components/sections/ReleaseTimeline.tsx`
- [x] T028 [P] [US4] Implement About Application page (`/[locale]/about`) displaying `ApplicationProfile.techStack`, `ApplicationProfile.licenseName`, `ApplicationProfile.licenseSummary`, and `ApplicationProfile.repoUrl` (citing `data-model.md`) in `app/[locale]/about/page.tsx`
- [x] T029 [P] [US4] Implement Privacy Policy page (`/[locale]/privacy`) rendering `PrivacySection.id` and `PrivacySection.points` (citing `data-model.md`) in `app/[locale]/privacy/page.tsx`
- [x] T030 [US4] Implement App Updates page (`/[locale]/updates`) in `app/[locale]/updates/page.tsx`

**Checkpoint**: User Story 4 is independently functional.

---

## Phase 7: User Story 5 - Menghubungi Pengelola, Melaporkan Bug, & Mendukung ScanSaku (Priority: P3)

**Goal**: Pengguna dapat menghubungi pengelola melalui formulir tervalidasi sisi klien (`mailto:scansaku.official@gmail.com`), melaporkan bug ke GitHub Issues, atau mendukung secara sukarela via Trakteer.

**Independent Test**: Buka `/id/contact` (dan `/en/contact`), uji input invalid (pesan error muncul) dan input valid (menghasilkan `mailto:` terenkode aman / tautan GitHub Issues untuk kategori bug).

- [x] T031 [P] [US5] Implement client-side contact form validation, control-character sanitization, and `mailto:` / GitHub Issues URI builders in `lib/validation/contact.ts`
- [x] T032 [P] [US5] Write unit tests (positive & negative cases) for contact validation & URI sanitization in `tests/contact-validation.test.ts`
- [x] T033 [US5] Build `ContactForm` client component in `components/sections/ContactForm.tsx`
- [x] T034 [US5] Implement Contact & Support page (`/[locale]/contact`) displaying `ApplicationProfile.supportEmail`, `ApplicationProfile.issuesUrl`, `ApplicationProfile.donationUrl` (citing `data-model.md`), quick FAQ, and `ContactForm` in `app/[locale]/contact/page.tsx`

**Checkpoint**: User Story 5 is independently functional.

---

## Phase 8: User Story 6 - Mengelola & Memperbarui Konten Resmi ScanSaku (Priority: P3)

**Goal**: Pengelola dapat memperbarui konten aplikasi secara aman dari satu sumber terstruktur (`lib/content/`) dengan validasi otomatis paritas dwibahasa dan allowlist URL resmi.

**Independent Test**: Jalankan `npm run test` untuk memastikan seluruh data `id`/`en` sinkron, seluruh URL eksternal lolos allowlist resmi, dan panduan pembaruan konten tersedia.

- [x] T035 [P] [US6] Write automated content integrity tests verifying `id`/`en` parity, official URL allowlist compliance, and zero fabricated fields in `tests/content-integrity.test.ts`
- [x] T036 [P] [US6] Document structured content update workflow (updating releases, screenshots, FAQs in `lib/content/`) in `README.md`

**Checkpoint**: User Story 6 is independently verified.

---

## Phase 9: Polish & Cross-Cutting Concerns

**Purpose**: Final validation across all user stories per `quickstart.md` and project constitution.

- [x] T037 Run `npx tsc --noEmit`, `npm run lint`, `npm run lint:eslint`, and `npm run test` and resolve any issues
- [x] T038 Run `npm run build` to verify static generation (SSG) of all 18 bilingual routes, `/sitemap.xml`, and `/robots.txt`
- [x] T039 Verify responsive layouts (`360px`, `768px`, `1280px+`), keyboard accessibility, SEO metadata, and security headers per `specs/001-scansaku-official-website/quickstart.md`
- [x] T040 Audit all created/modified modules to confirm file size < 500 lines and clean up any unused starter template references

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — start immediately.
- **Foundational (Phase 2)**: Depends on Phase 1 — **BLOCKS** all user stories (Phases 3–8).
- **User Stories (Phases 3–8)**: All depend on Phase 2 completion. Can be executed sequentially by priority (`US1` → `US2` → `US3` → `US4` → `US5` → `US6`) or in parallel across different route/component files.
- **Polish (Phase 9)**: Depends on all desired user stories being complete.

### Parallel Opportunities

- **Phase 1**: `T002`, `T003`, `T004` can run in parallel.
- **Phase 2**: `T006`, `T007`, `T009`, `T011`, `T012`, `T013`, `T014`, `T016` can run in parallel once `T005` is defined.
- **US1**: `T017` and `T018` can run in parallel before `T019`.
- **US3**: `T024` and `T025` can run in parallel before `T026`.
- **US4**: `T027`, `T028`, `T029` can run in parallel before `T030`.
- **US5**: `T031` and `T032` can run in parallel; `T033` follows `T031`.
- **US6**: `T035` and `T036` can run in parallel.

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1 (Setup) + Phase 2 (Foundational).
2. Complete Phase 3 (User Story 1: Homepage + Download Page).
3. **STOP and VALIDATE**: Verify `/id` and `/en` Homepage → Download Page flow, typecheck, lint, and build.

### Incremental Delivery

1. Setup + Foundational → Core foundation ready.
2. Add US1 (Homepage & Download) → MVP ready.
3. Add US2 (Features & Screenshots) → Full product showcase.
4. Add US3 (How To Use & FAQ) + US4 (About, Privacy, Updates) → Complete documentation & trust layer.
5. Add US5 (Contact & Support) + US6 (Content Integrity Tests & Guide) → Full scope complete.
6. Run Phase 9 (Polish & Cross-Cutting Validation).
