# ScanSaku Official Website (`scansaku-web`)

Website resmi untuk aplikasi Android **ScanSaku** ([Arxy-Wins/ScanSaku](https://github.com/Arxy-Wins/ScanSaku)).

## Menjalankan Proyek

```bash
pnpm dev                # Jalankan server pengembangan di http://localhost:3000
pnpm build              # Jalankan oxlint --type-aware lalu build produksi
pnpm start              # Jalankan hasil build produksi
pnpm lint               # Jalankan oxlint --type-aware
pnpm exec tsc --noEmit  # Pemeriksaan tipe TypeScript
pnpm test               # Jalankan unit & content integrity tests (Rstest)
```

## Pembaruan Konten Terstruktur (Tanpa Admin CMS Runtime)

Seluruh konten website dikelola di repositori pada direktori `lib/content/` agar aman, teraudit di Git, dan bebas dari basis data runtime:

1. **Konstanta & Tautan Resmi**: `lib/content/site-config.ts` (tautan GitHub Releases, email dukungan, info teknis terverifikasi).
2. **Konten Dwibahasa**: Perbarui `lib/content/id.ts` dan `lib/content/en.ts` secara bersamaan agar paritas Bahasa Indonesia dan Bahasa Inggris tetap terjaga.
3. **Screenshot Asli**: Simpan screenshot asli format WebP di `public/images/screenshot/` lalu daftarkan pada `lib/content/screenshots-id.ts` dan `lib/content/screenshots-en.ts`.
4. **Catatan Rilis**: Tambahkan entri rilis resmi pada array `releases` di `id.ts` dan `en.ts` dengan format tanggal `YYYY-MM-DD` dan tautan di bawah `https://github.com/Arxy-Wins/ScanSaku/releases`.
5. **Validasi Otomatis**: Jalankan `pnpm lint`, `pnpm exec tsc --noEmit`, dan `pnpm test` setelah mengubah konten untuk memastikan paritas dwibahasa dan allowlist URL tetap valid.
