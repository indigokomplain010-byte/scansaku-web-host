# Contract: Content Integrity, UI States, & Contact Security

**Feature**: `001-scansaku-official-website`  
**Date**: 2026-12-12

## 1. Empty & Partial Data Fallback Contract

| Condition | Required UI Behavior |
|-----------|----------------------|
| `latestVersion === null` | Tampilkan badge/teks `"Versi Terbaru (GitHub Releases)"` dan tautkan ke `releasesUrl`; jangan tampilkan nomor versi tebakan. |
| `apkSizeLabel === null` | Sembunyikan baris ukuran file atau tampilkan `"Lihat ukuran pada halaman rilis GitHub"`; jangan tampilkan angka perkiraan. |
| `screenshots.length === 0` | Tampilkan panel informasi jujur bahwa galeri screenshot resmi sedang disiapkan, sertakan tautan ke repositori resmi, dan jangan tampilkan gambar stok/mockup palsu. |
| `releases.length === 0` | Tampilkan tautan langsung ke `https://github.com/Arxy-Wins/ScanSaku/releases` sebagai sumber riwayat rilis resmi. |

## 2. Contact Form Validation & Output Contract

- **Input Fields**:
  - `name`: wajib, 2–80 karakter.
  - `email`: wajib, format email valid, maks 120 karakter.
  - `category`: `"question" | "suggestion" | "bug"`.
  - `subject`: wajib, 3–120 karakter.
  - `message`: wajib, 10–2000 karakter.
- **Sanitization**:
  - Hapus karakter kontrol (`\r`, `\n` pada field satu baris seperti `name`, `email`, `subject`) untuk mencegah header injection pada URI `mailto:`.
  - Seluruh parameter URI di-encode menggunakan `encodeURIComponent`.
- **Action Output**:
  - Menghasilkan tautan `mailto:scansaku.official@gmail.com?subject=...&body=...`.
  - Jika `category === "bug"`, tampilkan pula aksi cepat menuju `https://github.com/Arxy-Wins/ScanSaku/issues/new` dengan parameter `title` dan `body` terenkode aman.
  - Tidak ada pengiriman ke API server atau penyimpanan ke database/cookie.

## 3. Security Headers Contract (`next.config.ts`)

Seluruh respons HTTP halaman statis wajib menyertakan header keamanan dasar:
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`
