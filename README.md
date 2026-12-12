# ScanSaku Official Website (`scansaku-web`)

Website resmi untuk aplikasi Android **ScanSaku** ([Arxy-Wins/ScanSaku](https://github.com/Arxy-Wins/ScanSaku)). Dibangun sebagai situs statis dwibahasa (`/id` sebagai default dari `/`, dan `/en`) tanpa database atau CMS runtime.

## Tech Stack

- **Framework**: Next.js `16.5.1` (App Router, multiple root layouts, `globalNotFound`)
- **UI & Styling**: React `19.3.1`, TypeScript `5` (strict), Tailwind CSS `4`, tema terang/gelap mengikuti perangkat + toggle manual
- **Animasi**: `framer-motion` `15.0.2` via `<LazyMotion>` asinkron (`lib/motion-features.ts`) dan komponen `framer-motion/m`
- **Linter & Test**: `oxlint` `1.97.0` (`--type-aware`), `@rstest/core` `0.12.6`

## Konfigurasi Lingkungan

Salin file contoh variabel lingkungan sebelum menjalankan proyek di domain produksi:

```bash
cp .env.example .env
```

Variabel di `.env.example`:
- `NEXT_PUBLIC_SITE_URL`: URL dasar situs (misalnya `https://scansaku.vercel.app`) untuk canonical URL, `hreflang`, `sitemap.xml`, `robots.txt`, JSON-LD, `llms.txt`, dan `llms-full.txt`.

## Menjalankan Proyek

```bash
pnpm install             # Pasang dependensi proyek
pnpm dev                 # Jalankan server pengembangan di http://localhost:3000
pnpm build               # Jalankan oxlint --type-aware lalu build produksi
pnpm start               # Jalankan hasil build produksi
pnpm lint                # Jalankan oxlint --type-aware
pnpm exec tsc --noEmit   # Pemeriksaan tipe TypeScript
pnpm test                # Jalankan unit & content integrity tests (Rstest)
```

## Struktur Proyek

- `app/(root)/`: Redirect permanen dari `/` ke `/id`.
- `app/global-not-found.tsx`: Halaman 404 global (`noindex, nofollow`).
- `app/[locale]/`: Layout dan halaman dwibahasa (`/id` dan `/en`) untuk Beranda, `features`, `screenshots`, `how-to-use`, `download`, `about`, `updates`, `contact`, `privacy`, dan `use-cases/[slug]`, serta preloader awal (`SplashPreloader`) dan indikator transisi rute (`template.tsx` + `LoadingState`).
- `app/sitemap.ts`, `app/robots.ts`, `app/llms.txt/route.ts`, `app/llms-full.txt/route.ts`, `app/[locale]/opengraph-image.tsx`: Endpoint SEO, peta situs XML, Open Graph, dan referensi terstruktur untuk mesin pencari serta AI.
- `components/`: Komponen layout (`SiteHeader`, `SiteFooter`, `ThemeToggle`, `LanguageSwitcher`, `SplashPreloader`), section halaman (`HeroSection`, `ScreenshotGallery`, `FaqAccordion`, `ContactForm`, `FeatureHighlightGrid`, `GuideStepsList`, `ReleaseTimeline`), provider (`MotionProvider`), dan UI bersama.
- `lib/content/`: Sumber konten statis (`site-config.ts`, `id.ts`, `en.ts`, `screenshots-id.ts`, `screenshots-en.ts`, `use-cases.ts`, `types.ts`, `index.ts`).
- `lib/seo/`: Helper metadata, URL situs, dan skema JSON-LD (`serializeJsonLd` dengan escaping `<`).
- `lib/validation/`: Sanitasi form kontak (`contact.ts`) dan allowlist URL/screenshot resmi (`urls.ts`).
- `public/images/screenshot/`: 10 screenshot asli aplikasi Android (`ss-1.webp` hingga `ss-10.webp`).
- `tests/`: Pengujian validasi kontak (`contact-validation.test.ts`) dan integritas konten serta paritas dwibahasa (`content-integrity.test.ts`).

## Pembaruan Konten Terstruktur (Tanpa Admin CMS Runtime)

Seluruh konten dikelola langsung di dalam repositori agar mudah diaudit melalui Git:

1. **Konstanta & Tautan Resmi**: Perbarui `lib/content/site-config.ts` (versi rilis, tautan GitHub Releases, email dukungan, info teknis terverifikasi).
2. **Konten Dwibahasa**: Perbarui `lib/content/id.ts`, `lib/content/en.ts`, serta `lib/content/use-cases.ts` secara bersamaan agar paritas Bahasa Indonesia dan Bahasa Inggris tetap terjaga.
3. **Screenshot Asli**: Simpan screenshot aplikasi asli berformat WebP di `public/images/screenshot/` lalu daftarkan pada `lib/content/screenshots-id.ts` dan `lib/content/screenshots-en.ts`.
4. **Catatan Rilis**: Tambahkan entri rilis resmi pada array `releases` di `id.ts` dan `en.ts` dengan format tanggal `YYYY-MM-DD` dan tautan di bawah `https://github.com/Arxy-Wins/ScanSaku/releases`.
5. **Validasi Otomatis**: Jalankan `pnpm lint`, `pnpm exec tsc --noEmit`, dan `pnpm test` setelah mengubah konten untuk memastikan paritas dwibahasa, keamanan serialisasi JSON-LD, dan allowlist URL tetap valid.

## Catatan Keamanan & Performa

- `next.config.ts` mengaktifkan format gambar `image/avif` dan `image/webp` dengan `minimumCacheTTL: 2678400`, cache header untuk aset `/images/*` serta `/favicon/*`, serta header keamanan (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, dan `Content-Security-Policy-Report-Only`).
- Tidak ada API mutasi server atau penyimpanan data pengguna di situs; formulir kontak menyiapkan draf `mailto:` atau tautan GitHub Issues yang disanitasi di sisi klien.
