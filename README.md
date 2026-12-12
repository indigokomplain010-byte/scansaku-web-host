<p align="center"> 
  <img src="public/images/scansaku-logo.svg" alt="Logo ScanSaku" width="108" />
</p>

<h1 align="center">ScanSaku Web</h1>

<p align="center">
  Website resmi untuk aplikasi Android <strong>ScanSaku</strong>. Cepat, statis, dwibahasa (ID/EN), tanpa database, dan tanpa pelacak.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16.5-000000?style=flat-square&logo=next.js&logoColor=white" alt="Next.js 16.5" />
  <img src="https://img.shields.io/badge/React-19.3-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React 19.3" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript 5" />
  <img src="https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
  <img src="https://img.shields.io/badge/Oxlint%20%2B%20Rstest-Rust-DEA584?style=flat-square&logo=rust&logoColor=black" alt="Oxlint dan Rstest berbasis Rust" />
</p>

<p align="center">
  <a href="https://scansaku.vercel.app"><img src="https://img.shields.io/badge/Buka%20Website-2563EB?style=for-the-badge&logo=vercel&logoColor=white" alt="Buka Website ScanSaku" /></a>
  <a href="https://github.com/Arxy-Wins/ScanSaku"><img src="https://img.shields.io/badge/Repo%20Android-181717?style=for-the-badge&logo=github&logoColor=white" alt="Repositori Android ScanSaku" /></a>
</p>

---

## Daftar isi

1. [Apa itu scansaku-web?](#apa-itu-scansaku-web)
2. [Fitur website](#fitur-website)
3. [Menjalankan secara lokal](#menjalankan-secara-lokal)
4. [Struktur proyek](#struktur-proyek)
5. [Memperbarui konten](#memperbarui-konten)
6. [Keamanan dan otomatisasi](#keamanan-dan-otomatisasi)
7. [Dukung ScanSaku](#dukung-scansaku)
8. [Tautan dan kontak](#tautan-dan-kontak)

## Apa itu scansaku-web?

`scansaku-web` adalah pusat informasi resmi untuk aplikasi Android [**ScanSaku**](https://github.com/Arxy-Wins/ScanSaku). Di sini pengguna bisa melihat fitur lengkap, screenshot aplikasi asli, panduan pemasangan APK, catatan rilis, kebijakan privasi, dan tautan unduhan resmi.

Seluruh konten dikelola langsung di dalam repositori sebagai situs *static-first* tanpa database, tanpa login, dan tanpa CMS runtime agar ringan, aman, serta mudah dirawat.

## Fitur website

**Konten & Navigasi**
- Dwibahasa penuh: Bahasa Indonesia (`/id`, default dari `/`) dan Bahasa Inggris (`/en`)
- 9 halaman utama (Beranda, Fitur, Screenshot, Cara Pakai & FAQ, Unduh APK, Tentang, Pembaruan, Kontak, Privasi) ditambah 3 halaman panduan penggunaan (`use-cases/[slug]`) per bahasa
- Galeri 10 screenshot asli aplikasi Android lengkap dengan pratinjau lightbox dan navigasi keyboard/geser

**Tampilan & Performa**
- Tema terang dan gelap yang otomatis mengikuti pengaturan perangkat, plus tombol ganti tema manual
- Animasi halus via `framer-motion` dengan `<LazyMotion>` asinkron (`framer-motion/m`) dan CSS compositor keyframes untuk preloader/indikator scanner
- Gambar otomatis dioptimalkan ke AVIF/WebP dengan cache header jangka panjang untuk aset statis di `public/`

**SEO & AI Discovery**
- Canonical URL, `hreflang` (`id`, `en`, `x-default`), `sitemap.xml`, `robots.txt` sesuai RFC 9309, dan Open Graph image
- Structured data JSON-LD faktual (`SoftwareApplication`, `WebSite`, `BreadcrumbList`, `FAQPage`, `HowTo`) tanpa rating atau angka fiktif
- Referensi ramah mesin dan AI di `/llms.txt` dan `/llms-full.txt`
- Integrasi **IndexNow** untuk memberi tahu Bing dan mesin pencari pendukung saat URL diperbarui

## Menjalankan secara lokal

Perlu Node.js 22+ dan [`pnpm`](https://pnpm.io/).

```bash
pnpm install
cp .env.example .env     # sesuaikan NEXT_PUBLIC_SITE_URL jika memakai domain sendiri
pnpm dev                 # jalankan dev server di http://localhost:3000
```

Perintah lainnya:

```bash
pnpm build               # jalankan oxlint --type-aware lalu build produksi
pnpm start               # jalankan hasil build produksi
pnpm lint                # cek kode dengan oxlint --type-aware
pnpm exec tsc --noEmit   # cek tipe TypeScript
pnpm test                # jalankan unit & content integrity tests (Rstest)
pnpm indexnow            # kirim daftar URL dari sitemap.xml ke api.indexnow.org
```

> Catatan: jalankan `pnpm indexnow` hanya setelah deployment produksi aktif agar file verifikasi IndexNow di `public/` bisa diakses publik.

## Struktur proyek

- `app/(root)/`: redirect permanen dari `/` ke `/id`.
- `app/global-not-found.tsx`: halaman 404 global (`noindex, nofollow`).
- `app/[locale]/`: layout dan seluruh halaman dwibahasa (`/id` dan `/en`), preloader awal, dan transisi rute.
- `app/sitemap.ts`, `app/robots.ts`, `app/llms.txt/`, `app/llms-full.txt/`: endpoint SEO dan referensi mesin.
- `components/`: komponen layout, section halaman, provider motion, dan UI bersama.
- `lib/content/`: seluruh sumber konten statis (`site-config.ts`, `id.ts`, `en.ts`, `screenshots-id.ts`, `screenshots-en.ts`, `use-cases.ts`).
- `lib/seo/`: helper metadata, URL situs, dan serialisasi JSON-LD (`serializeJsonLd`).
- `lib/validation/`: sanitasi formulir kontak (`mailto:` / GitHub Issues) dan allowlist URL/screenshot resmi.
- `public/images/screenshot/`: 10 screenshot asli aplikasi (`ss-1.webp` hingga `ss-10.webp`).
- `scripts/submit-indexnow.mjs`: pengirim URL sitemap ke IndexNow.
- `tests/`: pengujian validasi kontak dan integritas konten dwibahasa.

## Memperbarui konten

1. **Info aplikasi & tautan resmi:** ubah `lib/content/site-config.ts`.
2. **Teks & fitur:** ubah `lib/content/id.ts`, `lib/content/en.ts`, dan `lib/content/use-cases.ts` secara bersamaan agar paritas kedua bahasa tetap terjaga.
3. **Screenshot asli:** tambahkan file WebP di `public/images/screenshot/`, lalu daftarkan di `lib/content/screenshots-id.ts` dan `lib/content/screenshots-en.ts`.
4. **Catatan rilis:** tambahkan entri baru pada array `releases` di `id.ts` dan `en.ts` dengan format tanggal `YYYY-MM-DD`.
5. **Cek sebelum commit:** jalankan `pnpm lint`, `pnpm exec tsc --noEmit`, dan `pnpm test`.

## Keamanan dan otomatisasi

- **Header keamanan (`next.config.ts`):** `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, dan `Content-Security-Policy-Report-Only`.
- **Perlindungan kode:** tidak ada API mutasi server atau database; formulir kontak hanya membentuk tautan `mailto:` atau GitHub Issues yang telah disanitasi di sisi klien; JSON-LD di-escape dengan `serializeJsonLd`; seluruh tautan `target="_blank"` memakai `rel="noopener noreferrer"`.
- **GitHub Actions ([`security-audit.yml`](.github/workflows/security-audit.yml)):** menjalankan `pnpm audit --audit-level=moderate` pada push/PR ke `main` dan terjadwal mingguan setiap Senin pukul 01:00 UTC.
- **Dependabot ([`dependabot.yml`](.github/dependabot.yml)):** memantau pembaruan `npm` (dibatasi *patch* & *minor* untuk update rutin) serta `github-actions` setiap Senin pukul 09:00 `Asia/Makassar`.

## Dukung ScanSaku

ScanSaku gratis, dan semua fiturnya bisa dipakai tanpa bayar apa pun.

Kalau aplikasi ini membantumu dan kebetulan lagi ada rezeki lebih, boleh banget traktir lewat Trakteer. Berapa saja, seikhlasnya. Tidak juga tidak apa-apa kok, sudah dipakai saja sudah senang. 😄

<p align="center">
  <a href="https://trakteer.id/zqib81jggendbvumrcyu/tip?open=true"><img src="https://img.shields.io/badge/Traktir%20saya-di%20Trakteer-be1e2d?style=for-the-badge" alt="Traktir saya di Trakteer" /></a>
</p>

Cara lain yang sama berharganya: kasih bintang ⭐ di [repositori GitHub](https://github.com/Arxy-Wins/ScanSaku), ceritakan ke teman, atau laporkan bug yang kamu temukan.

## Tautan dan kontak

- **Website resmi:** [scansaku.vercel.app](https://scansaku.vercel.app)
- **Aplikasi Android (kode & rilis):** [github.com/Arxy-Wins/ScanSaku](https://github.com/Arxy-Wins/ScanSaku)
- **Laporan bug & saran:** [GitHub Issues](https://github.com/Arxy-Wins/ScanSaku/issues) atau email ke **scansaku.official@gmail.com**

Copyright © 2026 ScanSaku
