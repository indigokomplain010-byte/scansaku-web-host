# Contract: Routes & SEO Strategy

**Feature**: `001-scansaku-official-website`  
**Date**: 2026-12-12

## 1. Route Map (Dedicated Multi-Page Bilingual Architecture)

Rute root `/` mengarahkan ke `/id` (bahasa default Indonesia). Seluruh halaman inti di-generate secara statis untuk `locale` ∈ `{"id", "en"}`.

| Page Module | Route (`id`) | Route (`en`) | Purpose |
|-------------|--------------|--------------|---------|
| Homepage | `/id` | `/en` | Hero, identitas, screenshot highlight, ringkasan fitur, CTA Download |
| App Features | `/id/features` | `/en/features` | Daftar lengkap 4 kategori fitur & manfaat |
| App Screenshots | `/id/screenshots` | `/en/screenshots` | Galeri responsif screenshot asli + lightbox preview |
| About Application | `/id/about` | `/en/about` | Tujuan aplikasi, platform, kompatibilitas, lisensi, repo resmi |
| How To Use | `/id/how-to-use` | `/en/how-to-use` | Panduan unduh/instalasi, tutorial 4 langkah, FAQ & troubleshooting |
| App Updates | `/id/updates` | `/en/updates` | Riwayat versi, tanggal rilis, fitur baru, perbaikan, peningkatan |
| Download Page | `/id/download` | `/en/download` | Ikon, syarat minimum, tautan APK resmi terverifikasi, info keamanan |
| Contact & Support | `/id/contact` | `/en/contact` | Email resmi, GitHub Issues, FAQ ringkas, formulir kontak tervalidasi |
| Privacy Policy | `/id/privacy` | `/en/privacy` | Kebijakan data, izin kamera saja, tanpa internet/pelacak, penyimpanan lokal |

## 2. Technical SEO Endpoints

- `app/sitemap.ts`: Menghasilkan XML sitemap mencakup seluruh 18 rute (`/id/...` dan `/en/...`) beserta `alternates.languages` (`id`, `en`).
- `app/robots.ts`: Mengizinkan indexing seluruh halaman publik dan menunjuk ke `sitemap.xml`.

## 3. Per-Page Metadata & Structured Data Contract

Setiap halaman wajib mendefinisikan `generateMetadata({ params })` yang mengembalikan:
- `title`: Format `"<Judul Halaman> | ScanSaku"` (unik per halaman & bahasa).
- `description`: Ringkas (120–160 karakter), akurat, bebas klaim berlebihan.
- `alternates.canonical`: URL kanonik halaman aktif.
- `alternates.languages`: Pasangan `{ id: "/id/...", en: "/en/..." }`.
- `openGraph`: `title`, `description`, `type: "website"`, `locale` (`id_ID` / `en_US`), dan gambar OG resmi jika tersedia.

**JSON-LD (`SoftwareApplication`)** pada Homepage & Download Page:
- Hanya boleh memuat atribut faktual: `@type: "SoftwareApplication"`, `name: "ScanSaku"`, `operatingSystem: "Android 10+"`, `applicationCategory: "UtilitiesApplication"`, `offers: { "@type": "Offer", price: "0", priceCurrency: "IDR" }`, `license`, dan `downloadUrl` resmi.
- **DILARANG** menyertakan `aggregateRating`, `reviewCount`, atau `interactionStatistic` karena tidak ada data rating/jumlah pengguna terverifikasi.
