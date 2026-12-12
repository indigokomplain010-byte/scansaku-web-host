# Phase 0 Research: Website Resmi ScanSaku (`scansaku-web`)

**Date**: 2026-12-12  
**Feature**: `001-scansaku-official-website`  
**Spec**: [spec.md](./spec.md)

## 1. Evaluasi Kebutuhan Database, Backend, dan Admin CMS

- **Decision**: Tidak menggunakan database dan tidak membangun Admin Dashboard/CMS runtime. Seluruh konten dikelola sebagai modul data terstruktur (TypeScript/JSON) di dalam repositori (`lib/content/`).
- **Rationale**:
  - Sesuai hasil klarifikasi (`spec.md` FR-014) dan Konstitusi Prinsip VI (*Maintainability*) & VII (*Security & Performance*).
  - `scansaku-web` merepresentasikan satu produk Android (`ScanSaku`) dengan frekuensi pembaruan konten yang rendah (rilis versi baru, penambahan screenshot, pembaruan FAQ).
  - Tanpa database dan panel admin runtime, website bebas dari permukaan serangan autentikasi/upload file/injeksi SQL, tidak memerlukan biaya infrastruktur database, dan dapat di-build sepenuhnya sebagai halaman statis (SSG) dengan performa optimal.
- **Alternatives Considered**:
  - *PostgreSQL/SQLite + Custom Admin Dashboard*: Ditolak karena menambah kompleksitas auth, CSRF, file upload, migrasi, dan pemeliharaan untuk kebutuhan editorial tunggal.
  - *Headless CMS eksternal*: Ditolak karena menambah dependensi pihak ketiga dan potensi kegagalan runtime tanpa manfaat nyata dibanding Git-based structured content.

## 2. Strategi Rendering & Arsitektur Next.js (Existing Project Alignment)

- **Decision**: Menggunakan **Next.js 16.5.1 App Router** dengan **React 19.3.1 Server Components** sebagai default dan **Static Site Generation (SSG)** melalui `generateStaticParams` untuk seluruh rute dwibahasa (`id` dan `en`). Client Components (`"use client"`) hanya digunakan pada pulau interaktif (*interactive islands*): pengalih bahasa, menu navigasi mobile, lightbox galeri screenshot, akordeon FAQ, dan formulir kontak sisi klien.
- **Rationale**:
  - Proyek existing sudah menggunakan `next: 16.5.1`, `react: 19.3.1`, `tailwindcss: ^4`, dan `typescript: ^5`.
  - Server Components + SSG menghasilkan HTML statis yang cepat dimuat, ramah SEO, dan meminimalkan JavaScript di sisi klien.
  - Catatan kompatibilitas Next.js 16: `params` pada `page.tsx`, `layout.tsx`, dan `generateMetadata` bertipe `Promise` sehingga wajib di-`await`.
- **Alternatives Considered**:
  - *Server-Side Rendering (SSR) dinamis per request*: Tidak diperlukan karena data berasal dari konten terstruktur di repositori.

## 3. Cakupan Bahasa & Routing Dwibahasa (`id` & `en`)

- **Decision**: Menggunakan rute berprefiks bahasa `/id/...` dan `/en/...` dengan **Bahasa Indonesia (`id`) sebagai bahasa default**. Rute akar `/` mengarahkan pengunjung ke `/id` (atau merender versi default dengan tautan kanonik ke `/id`).
- **Rationale**:
  - Dokumentasi utama (`docs/README-ScanSaku.md`) dan mayoritas terminologi produk berbahasa Indonesia, sementara aplikasi ScanSaku sendiri mendukung Bahasa Indonesia dan Bahasa Inggris.
  - Prefiks URL `/id` dan `/en` memastikan setiap bahasa memiliki URL kanonik dan metadata SEO (`hreflang`) yang jelas serta dapat di-generate secara statis saat build.
- **Alternatives Considered**:
  - *Penyimpanan bahasa hanya di `localStorage` tanpa perubahan URL*: Ditolak karena menghalangi mesin pencari mengindeks versi bahasa Inggris dan menyulitkan berbagi tautan langsung dalam bahasa tertentu.

## 4. Sistem Desain & Konsistensi Visual dengan Aplikasi Android

- **Decision**: Menggunakan **Tailwind CSS v4** (`@theme inline` di `app/globals.css`) dan font `Geist` + `Geist Mono` yang sudah terpasang di `app/layout.tsx`. Palet warna utama berakar pada warna resmi yang terverifikasi di `docs/README-ScanSaku.md`:
  - Primary Brand Blue: `#2563EB` (sesuai badge tombol *Unduh APK* di README) dengan hover `#1D4ED8`.
  - Android Accent: `#3DDC84` (digunakan terbatas untuk indikator platform Android 10+).
  - Netral Terang: Background `#FFFFFF`, Surface `#F8FAFC`, Text `#0F172A`, Muted `#475569`, Border `#E2E8F0`.
  - Netral Gelap (mendukung mode gelap): Background `#0B1120`, Surface `#1E293B`, Text `#F8FAFC`, Muted `#94A3B8`, Border `#334155`.
- **Rationale**: Mempertahankan konfigurasi existing (`app/layout.tsx`, `app/globals.css`, `postcss.config.mjs`) tanpa menambah library UI eksternal yang berat, sekaligus memastikan kontras memenuhi standar aksesibilitas WCAG 2.1 AA.
- **Alternatives Considered**:
  - *Menambah component library penuh (mis. MUI/Chakra)*: Ditolak karena bertentangan dengan prinsip minimal dependensi dan batas ukuran kode yang ringkas.

## 5. Integritas Konten, Tautan Unduhan, & Aset Screenshot

- **Decision**:
  - Seluruh data fitur, izin, kompatibilitas, lisensi, dan kontak diambil langsung dari `docs/README-ScanSaku.md` dan ditautkan hanya ke URL resmi `https://github.com/Arxy-Wins/ScanSaku` (termasuk `releases/latest/download/ScanSaku.apk`, `releases`, `issues`, `scansaku.official@gmail.com`, dan tautan Trakteer resmi di README).
  - Kolom opsional yang belum tersedia di README (nomor versi spesifik, ukuran file APK, riwayat rilis detail, dan file screenshot asli) dimodelkan sebagai field opsional/nullable. Jika kosong, UI menampilkan status jujur (mis. mengarahkan ke halaman GitHub Releases resmi untuk detail versi/ukuran terbaru, dan menyembunyikan atau menampilkan keterangan resmi pada galeri tanpa gambar palsu).
- **Rationale**: Memenuhi Konstitusi Prinsip II (*Accuracy & Content Integrity — NON-NEGOTIABLE*) dan `spec.md` Edge Cases.

## 6. Mekanisme Formulir Kontak & Keamanan Sisi Klien

- **Decision**: Formulir kontak menggunakan validasi TypeScript murni di sisi klien (nama/pengirim, email, kategori topik: Pertanyaan Umum / Saran / Laporan Bug, subjek, pesan) dengan sanitasi karakter kontrol dan pembatasan panjang teks. Setelah valid, formulir menyusun tautan `mailto:scansaku.official@gmail.com` terenkode aman (`encodeURIComponent`), atau untuk kategori Laporan Bug menawarkan tombol langsung menuju `https://github.com/Arxy-Wins/ScanSaku/issues/new` dengan template judul/isi.
- **Rationale**: Sesuai `spec.md` FR-010 (Q2: B). Nol data pribadi dikirim atau disimpan di server website, selaras dengan filosofi privasi ScanSaku.

## 7. Strategi Pengujian & Verifikasi Kualitas

- **Decision**:
  - Unit & logic testing menggunakan **Vitest** (skrip `"test": "vitest run"` sudah tersedia di `package.json`; paket `vitest` perlu diverifikasi/dipasang saat fase implementasi jika belum ada di `node_modules`).
  - Linting & typechecking menggunakan skrip existing: `npm run lint` (`oxlint --type-aware`), `npm run lint:eslint` (`eslint .`), dan `tsc --noEmit`.
  - Verifikasi build SSG menggunakan `npm run build` dan pengujian fungsional/responsif/aksesibilitas/SEO pada server lokal (`npm run start`).
- **Rationale**: Memanfaatkan toolchain yang sudah dikonfigurasi di `package.json` tanpa duplikasi alat.
