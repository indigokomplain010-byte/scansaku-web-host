# Implementation Plan: Website Resmi ScanSaku (`scansaku-web`)

**Branch**: `001-scansaku-official-website` | **Date**: 2026-12-12 | **Spec**: [spec.md](./spec.md)  
**Input**: Feature specification from `specs/001-scansaku-official-website/spec.md` dan `docs/README-ScanSaku.md`.

## Summary

Membangun website resmi **ScanSaku** (`scansaku-web`) sebagai pusat informasi produk aplikasi Android ScanSaku (`https://github.com/Arxy-Wins/ScanSaku`). Website dirancang dengan **Next.js 16.5.1 App Router**, **React 19.3.1 Server Components**, **TypeScript**, dan **Tailwind CSS v4** menggunakan **Static Site Generation (SSG)** penuh untuk rute dwibahasa (`/id/*` sebagai default dan `/en/*`). Seluruh konten dikelola melalui modul data terstruktur di repositori (`lib/content/`) tanpa database maupun Admin CMS runtime, guna memaksimalkan keamanan, performa, dan kemudahan pemeliharaan sesuai konstitusi proyek.

## Technical Context

**Language/Version**: TypeScript 5 (`strict: true`), React 19.3.1, Next.js 16.5.1 (App Router)  
**Primary Dependencies**: `next`, `react`, `react-dom`, `tailwindcss` v4 (`@tailwindcss/postcss`), `eslint`, `oxlint` (seluruhnya sudah ada di `package.json`; tidak ada dependency runtime baru yang dibutuhkan)  
**Storage**: N/A — Konten statis terstruktur berbasis file TypeScript di `lib/content/` (version-controlled di Git)  
**Testing**: Vitest (`npm run test` — skrip sudah ada di `package.json`, paket `vitest` diverifikasi/dipasang saat implementasi bila belum tersedia), `tsc --noEmit`, `npm run lint`, `npm run lint:eslint`, serta verifikasi browser responsif & aksesibilitas  
**Target Platform**: Web (Responsive-first: smartphone 360px+, tablet 768px+, desktop 1280px+)  
**Project Type**: Single Next.js static-first web application  
**Performance Goals**: Halaman di-render statis (SSG), optimasi gambar via `next/image`, JavaScript klien minimal (hanya pulau interaktif), Target Lighthouse >= 90 pada Performance, Accessibility, Best Practices, dan SEO  
**Constraints**: Setiap file/modul dijaga modular dan ringkas (< 500 baris kode); nol fabrikasi fitur/rating/identitas; hanya tautan resmi `Arxy-Wins/ScanSaku`; nol penyimpanan pesan kontak di server  
**Scale/Scope**: 1 produk Android, 2 bahasa (`id`, `en`), 9 halaman inti per bahasa (18 rute statis + `sitemap.xml` + `robots.txt`)

## Constitution Check

_GATE: Must pass before Phase 0 research. Re-check after Phase 1 design._

| Principle                            | Compliance Status | How Plan Satisfies Gate                                                                                                                                   |
| ------------------------------------ | ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **I. Product-Focused**               | PASS              | Seluruh 9 halaman berfokus penuh pada aplikasi Android ScanSaku.                                                                                          |
| **II. Accuracy & Content Integrity** | PASS              | Sumber tunggal dari `docs/README-ScanSaku.md`; field opsional (`latestVersion`, `apkSizeLabel`, `screenshots`) memiliki fallback jujur tanpa data fiktif. |
| **III. User-Centric**                | PASS              | Navigasi jelas ke 9 area inti, CTA Download menonjol, dwibahasa `id`/`en`.                                                                                |
| **IV. Responsive-First**             | PASS              | Layout mobile-first Tailwind CSS v4 dengan pengujian 360px, 768px, 1280px+.                                                                               |
| **V. SEO-Friendly**                  | PASS              | Metadata unik per rute & bahasa, `hreflang`, Open Graph, `sitemap.ts`, `robots.ts`, JSON-LD faktual.                                                      |
| **VI. Maintainability**              | PASS              | Pemisahan `lib/content/`, `lib/seo/`, `lib/validation/`, dan `components/`; file < 500 baris; nol bloat dependensi.                                       |
| **VII. Security & Performance**      | PASS              | SSG penuh, tanpa DB/Admin CMS runtime, formulir `mailto:`/GitHub Issues tervalidasi tanpa backend PII, security headers di `next.config.ts`.              |

_Post-Design Re-check_: Seluruh artefak Phase 1 (`research.md`, `data-model.md`, `contracts/`, `quickstart.md`) mematuhi seluruh prinsip tanpa pengecualian.

## Project Structure

### Documentation (this feature)

```text
specs/001-scansaku-official-website/
├── plan.md              # Dokumen ini
├── research.md          # Phase 0: Keputusan arsitektur, desain, & evaluasi backend/CMS
├── data-model.md        # Phase 1: Skema entitas konten & invarian integritas
├── quickstart.md        # Phase 1: Panduan validasi & pengujian end-to-end
└── contracts/
    ├── routes-and-seo.md            # Kontrak rute dwibahasa, metadata, sitemap, JSON-LD
    └── content-and-ui-contracts.md  # Kontrak fallback data, formulir kontak, security headers
```

### Source Code (repository root)

Mempertahankan struktur existing (`app/`, `public/`, `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `postcss.config.mjs`) dan menambahkan modul terstruktur berikut:

```text
app/
├── globals.css                      # Token tema Tailwind CSS v4 (light/dark, palet ScanSaku)
├── layout.tsx                       # Root layout existing (Geist fonts)
├── page.tsx                         # Redirect /id (default locale)
├── sitemap.ts                       # XML sitemap untuk seluruh rute id & en
├── robots.ts                        # Aturan crawling & referensi sitemap
└── [locale]/
    ├── layout.tsx                   # Layout per-locale (Navbar, Footer, skip-to-content, metadata)
    ├── page.tsx                     # 1. Homepage
    ├── features/page.tsx            # 2. App Features
    ├── screenshots/page.tsx         # 3. App Screenshots
    ├── about/page.tsx               # 4. About Application
    ├── how-to-use/page.tsx          # 5. How To Use (+ FAQ & Troubleshooting)
    ├── updates/page.tsx             # 6. App Updates (Changelog)
    ├── download/page.tsx            # 7. Download Page
    ├── contact/page.tsx             # 8. Contact & Support
    └── privacy/page.tsx             # 9. Privacy Policy

components/
├── layout/
│   ├── SiteHeader.tsx               # Header responsif + navigasi desktop/mobile
│   ├── SiteFooter.tsx               # Footer dengan tautan resmi, lisensi, & kontak
│   └── LanguageSwitcher.tsx         # Client Component pengalih ID <-> EN
├── ui/
│   ├── SectionHeader.tsx            # Heading & subjudul konsisten
│   ├── Badge.tsx                    # Badge status/platform (Android 10+, Gratis, Offline)
│   └── OfficialCtaButton.tsx        # Tombol CTA Download & tautan eksternal aman
├── sections/
│   ├── HeroSection.tsx              # Hero Homepage (nama, tagline, ikon, CTA, preview)
│   ├── FeatureHighlightGrid.tsx     # Ringkasan & daftar 4 kategori fitur
│   ├── ScreenshotGallery.tsx        # Client Component galeri responsif + lightbox keyboard-accessible
│   ├── GuideStepsList.tsx           # Langkah instalasi & 4 langkah pakai
│   ├── FaqAccordion.tsx             # Client Component akordeon FAQ & troubleshooting
│   ├── ReleaseTimeline.tsx          # Daftar riwayat rilis resmi
│   └── ContactForm.tsx              # Client Component formulir tervalidasi (mailto:/GitHub Issues)

lib/
├── content/
│   ├── types.ts                     # Definisi tipe TypeScript (data-model.md)
│   ├── site-config.ts               # URL resmi terverifikasi & konstanta proyek
│   ├── id.ts                        # Konten terstruktur Bahasa Indonesia
│   ├── en.ts                        # Konten terstruktur Bahasa Inggris
│   └── index.ts                     # Helper getContent(locale)
├── seo/
│   ├── metadata.ts                  # Builder Metadata Next.js (canonical, hreflang, OG)
│   └── json-ld.ts                   # Generator JSON-LD SoftwareApplication faktual
└── validation/
    ├── contact.ts                   # Validasi & sanitasi input formulir kontak
    └── urls.ts                      # Validasi allowlist URL resmi ScanSaku

public/
├── favicon/                         # Ikon favicon, apple-touch-icon, & site.webmanifest resmi yang sudah tersedia
└── images/                          # Salinan logo resmi ScanSaku (dari docs/logo.svg)
    └── screenshot/                  # 10 screenshot asli aplikasi Android ScanSaku (ss-1.webp .. ss-10.webp)

tests/
├── content-integrity.test.ts        # Tes paritas id/en, URL allowlist, nol data fiktif
└── contact-validation.test.ts       # Tes positif & negatif validasi/sanitasi formulir kontak
```

**Structure Decision**: Menggunakan satu aplikasi Next.js App Router (`app/[locale]/...`) dengan pemisahan tegas antara data konten (`lib/content/`), utilitas SEO/validasi (`lib/seo/`, `lib/validation/`), dan komponen UI (`components/`). Setiap file dijaga fokus dan berada jauh di bawah batas 500 baris kode.

---

## Detailed Technical Deliverables

### 1. Architecture Overview

- **Static-First Server Components**: Seluruh halaman di `app/[locale]/` adalah React Server Components yang di-build menjadi HTML statis melalui `generateStaticParams` (`id` dan `en`).
- **Interactive Islands**: Interaktivitas klien dibatasi hanya pada `LanguageSwitcher`, `SiteHeader` (menu mobile), `ScreenshotGallery` (lightbox), `FaqAccordion`, dan `ContactForm`.
- **Single Source of Truth**: Seluruh teks, fitur, tautan unduhan, FAQ, dan catatan rilis berada di `lib/content/{id,en}.ts` dan `lib/content/site-config.ts` sehingga pembaruan cukup dilakukan di satu tempat.

### 2. Page Structure & Routing

Lihat kontrak lengkap pada [routes-and-seo.md](./contracts/routes-and-seo.md).

- `/` → redirect ke `/id`.
- `/[locale]` (`id` | `en`) → 9 rute halaman inti: Homepage, `/features`, `/screenshots`, `/about`, `/how-to-use`, `/updates`, `/download`, `/contact`, `/privacy`.
- `/sitemap.xml` & `/robots.txt` → di-generate oleh `app/sitemap.ts` dan `app/robots.ts`.

### 3. Component Structure & Design System

- **Color Palette**:
  - Primary Brand: `#2563EB` (sesuai badge tombol Unduh APK pada `README-ScanSaku.md`), hover `#1D4ED8`.
  - Android Accent: `#3DDC84` (badge kompatibilitas Android 10+).
  - Light Surface: `#FFFFFF` / `#F8FAFC`, Teks `#0F172A`, Muted `#475569`, Border `#E2E8F0`.
  - Dark Surface: `#0B1120` / `#1E293B`, Teks `#F8FAFC`, Muted `#94A3B8`, Border `#334155`.
- **Typography & Spacing**: Mempertahankan `Geist` (`--font-geist-sans`) & `Geist Mono` (`--font-geist-mono`) dari `app/layout.tsx`, skala tipografi responsif dengan ritme spasi konsisten (`max-w-6xl` container, `px-4 sm:px-6 lg:px-8`).
- **Breakpoints**: Mobile-first default (`360px+`), `sm` (`640px`), `md` (`768px`), `lg` (`1024px`), `xl` (`1280px`).

### 4. Database Schema & Admin CMS Evaluation

- **Keputusan**: **Tidak memerlukan database maupun Admin Dashboard CMS**.
- **Alasan**:
  1. Website hanya melayani 1 aplikasi (`ScanSaku`) dengan data bersifat editorial/statis.
  2. Penghapusan database & panel admin menghilangkan risiko keamanan autentikasi, CSRF, file upload, dan pemeliharaan server.
  3. Pengelolaan konten melalui `lib/content/` di Git memberikan audit trail penuh, review mudah, dan sinkronisasi langsung dengan rilis repositori ScanSaku.

### 5. Technology Decisions

- **Next.js 16.5.1 + React 19.3.1**: Sudah terpasang; mendukung SSG penuh, `next/image`, `next/font`, dan Metadata API bawaan.
- **Tailwind CSS v4**: Sudah terpasang; zero-runtime CSS dan token tema langsung di `app/globals.css`.
- **Tanpa Dependensi Tambahan**: Validasi formulir kontak, FAQ accordion, dan lightbox dibangun dengan TypeScript/React standar tanpa menambah library pihak ketiga yang tidak perlu.

### 6. User Flows

1. **Calon Pengguna (Download Flow)**: Homepage (`/id`) → lihat ringkasan & screenshot → klik CTA Download → Download Page (`/id/download`) → cek syarat Android 10+ arm64 & keamanan → klik tautan resmi `ScanSaku.apk` → ikuti panduan instalasi.
2. **Pengguna Baru/Aktif (Support & Guide Flow)**: Navigasi ke How To Use (`/id/how-to-use`) → baca panduan 4 langkah & FAQ → jika masih terkendala, buka Contact (`/id/contact`) → pilih email (`mailto:scansaku.official@gmail.com`) atau laporkan bug ke GitHub Issues.
3. **Pengguna Kritis Privasi (Trust Verification Flow)**: Homepage / Footer → Privacy Policy (`/id/privacy`) & About (`/id/about`) → verifikasi tidak ada izin internet, hanya izin kamera, lisensi PolyForm Noncommercial 1.0.0, dan tautan source code GitHub.

### 7. SEO Strategy

- Metadata per rute & bahasa via `generateMetadata` (`title`, `description`, `openGraph`, `alternates.canonical`, `alternates.languages`).
- `app/sitemap.ts` dan `app/robots.ts` bawaan Next.js.
- JSON-LD `SoftwareApplication` pada Homepage dan Download Page hanya dengan data terverifikasi (tanpa `aggregateRating`).
- HTML semantik (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`, satu `<h1>` per halaman, `alt` deskriptif pada seluruh gambar).

### 8. Security Strategy

- **Zero Server-Side PII**: Formulir kontak tidak mengirim/menyimpan data pengguna ke server atau database.
- **Input Validation & Sanitization**: Penghapusan karakter kontrol (`\r`, `\n` pada header) dan encoding `encodeURIComponent` pada URI `mailto:` serta tautan GitHub Issues.
- **URL Allowlist**: Memastikan seluruh tautan unduhan & eksternal tervalidasi ke host resmi `github.com/Arxy-Wins/ScanSaku` dan `trakteer.id/zqib81jggendbvumrcyu`.
- **Security Headers**: Konfigurasi `headers()` di `next.config.ts` (`X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`).

### 9. Testing Strategy

- **Unit & Integrity Tests (`Vitest`)**: Menguji paritas konten `id`/`en`, allowlist URL resmi, validasi & sanitasi formulir kontak (kasus positif & negatif), serta aturan zero-fabrication.
- **Static Quality Gates**: `npx tsc --noEmit`, `npm run lint`, `npm run lint:eslint`, dan `npm run build` (SSG).
- **Functional, Responsive, Accessibility & SEO Checks**: Verifikasi alur CTA Download <= 2 klik, viewport `360px`/`768px`/`1280px+`, navigasi keyboard & kontras warna, serta validasi `sitemap.xml`, `robots.txt`, dan metadata.

## Complexity Tracking

> Tidak ada pelanggaran terhadap konstitusi (`scansaku-web` Constitution v1.0.0). Arsitektur statis tanpa database/CMS runtime dipilih secara sadar untuk menjaga kesederhanaan, keamanan, dan keterpeliharaan.
