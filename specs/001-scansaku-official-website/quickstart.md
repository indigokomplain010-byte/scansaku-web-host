# Quickstart & Validation Guide: `scansaku-web`

**Feature**: `001-scansaku-official-website`  
**Date**: 2026-12-12

## 1. Prerequisites

- Node.js & npm (sesuai `package.json` proyek existing).
- Dependensi terpasang (`npm install` jika `node_modules` belum lengkap; untuk menjalankan `npm run test` dengan Vitest, verifikasi paket `vitest` tersedia pada fase implementasi).

## 2. Automated Verification Commands

1. **Typecheck**:
   ```bash
   npx tsc --noEmit
   ```
   *Expected*: Exit code 0 tanpa error tipe pada modul konten, komponen, dan rute App Router.

2. **Linting**:
   ```bash
   npm run lint
   npm run lint:eslint
   ```
   *Expected*: Exit code 0 tanpa error aksesibilitas, Next.js image/link, maupun aturan TypeScript.

3. **Unit & Content Integrity Tests**:
   ```bash
   npm run test
   ```
   *Expected*: Semua tes lolos, mencakup:
   - Paritas konten dwibahasa (`id` dan `en`) lengkap.
   - Validasi allowlist URL resmi (`Arxy-Wins/ScanSaku` & `scansaku.official@gmail.com`).
   - Validasi dan sanitasi formulir kontak (kasus positif & negatif).
   - Verifikasi tidak ada field terlarang (`aggregateRating`, tautan unduhan tidak terverifikasi).

4. **Production Static Build (SSG)**:
   ```bash
   npm run build
   ```
   *Expected*: Seluruh 18 rute (`/id/*`, `/en/*`), `/sitemap.xml`, dan `/robots.txt` ter-build sukses tanpa error.

## 3. Manual & Browser Verification Scenarios

1. **Primary Download Journey (SC-002)**:
   - Buka `/id`, klik CTA Download utama, verifikasi tiba di `/id/download` dalam <= 2 klik.
   - Pastikan tautan mengarah ke `https://github.com/Arxy-Wins/ScanSaku/releases/latest/download/ScanSaku.apk` dan syarat `Android 10+` & `64-bit (arm64)` terlihat jelas.
2. **Bilingual Switching**:
   - Pada halaman mana pun (mis. `/id/features`), klik pengalih bahasa ke `EN`, pastikan berpindah ke `/en/features` dengan seluruh konten dan metadata berbahasa Inggris.
3. **Responsive Viewports (SC-003)**:
   - Uji seluruh halaman pada lebar `360px` (smartphone), `768px` (tablet), dan `1280px+` (desktop). Pastikan tidak ada horizontal overflow atau tombol terpotong.
4. **Accessibility & SEO**:
   - Uji navigasi keyboard (`Tab`, `Enter`, `Escape` pada lightbox screenshot & menu mobile).
   - Periksa `/sitemap.xml`, `/robots.txt`, tag `<title>`, `<meta name="description">`, dan `<link rel="alternate" hreflang="...">`.
