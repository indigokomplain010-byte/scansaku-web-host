# Data Model: Website Resmi ScanSaku (`scansaku-web`)

**Feature**: `001-scansaku-official-website`  
**Date**: 2026-12-12  
**Storage Model**: Static, version-controlled TypeScript content modules in `lib/content/` (tidak menggunakan database runtime).

## 1. Locale & Bilingual Wrapper

```text
Locale = "id" | "en"
```

Seluruh konten publik tersedia untuk kedua locale (`id` sebagai default, `en` sebagai terjemahan setara) sehingga tidak ada halaman yang memiliki teks tercampur atau kosong pada salah satu bahasa.

## 2. Entities

### 2.1 `ApplicationProfile`

Merepresentasikan identitas resmi aplikasi Android ScanSaku (satu sumber kebenaran).

| Field               | Type             | Required | Rules / Constraints                                                                                                           |
| ------------------- | ---------------- | -------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `name`              | `string`         | Yes      | Harus `"ScanSaku"`                                                                                                            |
| `tagline`           | `string`         | Yes      | Sesuai README (`"Pemindai dokumen untuk Android. Gratis, tanpa iklan, tanpa akun, dan jalan tanpa internet."` dan padanan EN) |
| `description`       | `string`         | Yes      | Deskripsi akurat proses pemindaian lokal di perangkat                                                                         |
| `iconPath`          | `string`         | Yes      | Path lokal terverifikasi di `public/` (mis. `/images/scansaku-logo.svg`)                                                      |
| `minAndroidVersion` | `string`         | Yes      | `"Android 10+"`                                                                                                               |
| `architecture`      | `string`         | Yes      | `"64-bit (arm64)"`                                                                                                            |
| `techStack`         | `string[]`       | Yes      | `["Kotlin", "Jetpack Compose"]`                                                                                               |
| `licenseName`       | `string`         | Yes      | `"PolyForm Noncommercial 1.0.0"`                                                                                              |
| `licenseSummary`    | `string[]`       | Yes      | Poin hak & batasan sesuai README                                                                                              |
| `repoUrl`           | `string`         | Yes      | Harus `https://github.com/Arxy-Wins/ScanSaku`                                                                                 |
| `releasesUrl`       | `string`         | Yes      | Harus `https://github.com/Arxy-Wins/ScanSaku/releases`                                                                        |
| `latestApkUrl`      | `string`         | Yes      | Harus `https://github.com/Arxy-Wins/ScanSaku/releases/latest/download/ScanSaku.apk`                                           |
| `issuesUrl`         | `string`         | Yes      | Harus `https://github.com/Arxy-Wins/ScanSaku/issues`                                                                          |
| `supportEmail`      | `string`         | Yes      | Harus `scansaku.official@gmail.com`                                                                                           |
| `donationUrl`       | `string`         | No       | `https://trakteer.id/zqib81jggendbvumrcyu/tip?open=true` (sesuai README)                                                      |
| `latestVersion`     | `string \| null` | No       | Hanya diisi jika terverifikasi dari rilis resmi; jika `null`, UI tidak menebak                                                |
| `apkSizeLabel`      | `string \| null` | No       | Hanya diisi jika terverifikasi; jika `null`, UI menyembunyikan metrik ukuran                                                  |

### 2.2 `FeatureCategory` & `FeatureItem`

Merepresentasikan daftar fitur nyata aplikasi Android ScanSaku.

| Entity            | Field          | Type                                        | Required | Rules / Constraints                                                |
| ----------------- | -------------- | ------------------------------------------- | -------- | ------------------------------------------------------------------ |
| `FeatureCategory` | `id`           | `"scan" \| "edit" \| "share" \| "organize"` | Yes      | 4 kategori resmi sesuai README                                     |
| `FeatureCategory` | `title`        | `string`                                    | Yes      | `Memindai`, `Mengedit`, `Membagikan`, `Merapikan` (dan padanan EN) |
| `FeatureCategory` | `summary`      | `string`                                    | Yes      | Ringkasan kategori                                                 |
| `FeatureCategory` | `items`        | `FeatureItem[]`                             | Yes      | Minimal 1 item per kategori                                        |
| `FeatureItem`     | `id`           | `string`                                    | Yes      | Unik dalam kategori                                                |
| `FeatureItem`     | `title`        | `string`                                    | Yes      | Nama fitur nyata                                                   |
| `FeatureItem`     | `benefit`      | `string`                                    | Yes      | Deskripsi manfaat yang akurat tanpa klaim fiktif                   |
| `FeatureItem`     | `screenshotId` | `string \| null`                            | No       | Referensi opsional ke `ScreenshotAsset.id`                         |

### 2.3 `ScreenshotAsset`

Merepresentasikan aset screenshot asli aplikasi Android ScanSaku.

| Field         | Type     | Required | Rules / Constraints                                                                                                                             |
| ------------- | -------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `id`          | `string` | Yes      | Identifier unik                                                                                                                                 |
| `src`         | `string` | Yes      | Path lokal terverifikasi di `public/images/screenshot/` (`ss-1.webp`–`ss-10.webp`); dilarang URL eksternal tidak terverifikasi atau gambar stok |
| `alt`         | `string` | Yes      | Teks alternatif aksesibilitas deskriptif                                                                                                        |
| `title`       | `string` | Yes      | Judul layar aplikasi                                                                                                                            |
| `description` | `string` | Yes      | Penjelasan singkat fungsi layar                                                                                                                 |
| `width`       | `number` | Yes      | Dimensi asli gambar untuk mencegah CLS                                                                                                          |
| `height`      | `number` | Yes      | Dimensi asli gambar untuk mencegah CLS                                                                                                          |
| `order`       | `number` | Yes      | Urutan tampil (ascending)                                                                                                                       |

### 2.4 `ReleaseNote`

Merepresentasikan riwayat rilis resmi aplikasi ScanSaku.

| Field          | Type             | Required | Rules / Constraints                                                           |
| -------------- | ---------------- | -------- | ----------------------------------------------------------------------------- |
| `version`      | `string`         | Yes      | Nomor versi rilis resmi (mis. `v1.0.0`)                                       |
| `releaseDate`  | `string`         | Yes      | Format ISO `YYYY-MM-DD`                                                       |
| `summary`      | `string`         | Yes      | Ringkasan rilis                                                               |
| `added`        | `string[]`       | Yes      | Daftar fitur baru (boleh kosong jika tidak ada)                               |
| `fixed`        | `string[]`       | Yes      | Daftar perbaikan bug (boleh kosong)                                           |
| `improved`     | `string[]`       | Yes      | Daftar peningkatan performa/UI (boleh kosong)                                 |
| `releaseUrl`   | `string`         | Yes      | Harus berada di bawah domain `https://github.com/Arxy-Wins/ScanSaku/releases` |
| `apkSizeLabel` | `string \| null` | No       | Ukuran file APK jika diketahui                                                |

### 2.5 `GuideStep` & `FaqItem`

Merepresentasikan panduan penggunaan, instalasi, dan FAQ/troubleshooting.

| Entity      | Field         | Type                                                     | Required | Rules / Constraints                              |
| ----------- | ------------- | -------------------------------------------------------- | -------- | ------------------------------------------------ |
| `GuideStep` | `stepNumber`  | `number`                                                 | Yes      | Urutan 1..N                                      |
| `GuideStep` | `group`       | `"install" \| "usage"`                                   | Yes      | Panduan instalasi vs. panduan pakai              |
| `GuideStep` | `title`       | `string`                                                 | Yes      | Judul langkah                                    |
| `GuideStep` | `instruction` | `string`                                                 | Yes      | Instruksi jelas & praktis                        |
| `GuideStep` | `tip`         | `string \| null`                                         | No       | Tips opsional (mis. alas kontras & cahaya cukup) |
| `FaqItem`   | `id`          | `string`                                                 | Yes      | Identifier unik                                  |
| `FaqItem`   | `category`    | `"install" \| "usage" \| "privacy" \| "troubleshooting"` | Yes      | Kategori FAQ                                     |
| `FaqItem`   | `question`    | `string`                                                 | Yes      | Pertanyaan umum pengguna                         |
| `FaqItem`   | `answer`      | `string`                                                 | Yes      | Jawaban akurat berbasis fakta aplikasi           |

### 2.6 `PrivacySection`

Merepresentasikan poin kebijakan privasi yang akurat sesuai perilaku nyata aplikasi.

| Field    | Type       | Required | Rules / Constraints                                                                                     |
| -------- | ---------- | -------- | ------------------------------------------------------------------------------------------------------- |
| `id`     | `string`   | Yes      | Identifier unik                                                                                         |
| `title`  | `string`   | Yes      | Judul bagian (mis. Izin Perangkat, Penyimpanan Lokal, Tanpa Pelacak)                                    |
| `points` | `string[]` | Yes      | Pernyataan faktual (tanpa izin internet, hanya izin kamera, penyimpanan privat terhapus saat uninstall) |

## 3. Validation & Integrity Invariants

1. **URL Allowlist**: Setiap tautan eksternal pada konten unduhan/rilis/dukungan wajib lolos validasi host resmi (`github.com/Arxy-Wins/ScanSaku`, `trakteer.id/zqib81jggendbvumrcyu`, `mailto:scansaku.official@gmail.com`).
2. **Zero Fabrication**: Apabila `ScreenshotAsset[]` masih kosong sebelum aset gambar asli diserahkan, UI galeri wajib merender status kosong yang informatif tanpa menggantinya dengan ilustrasi fiktif.
3. **Bilingual Parity**: Setiap kunci data pada `id` harus memiliki padanan terjemahan pada `en` (dapat diverifikasi melalui unit test paritas skema).
