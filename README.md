# ScanSaku Official Website (`scansaku-web`)

Website resmi untuk aplikasi Android **ScanSaku** ([Arxy-Wins/ScanSaku](https://github.com/Arxy-Wins/ScanSaku)).

## Menjalankan Proyek

```bash
npm run dev       # Jalankan server pengembangan di http://localhost:3000
npm run build     # Build produksi (Static Site Generation)
npm run start     # Jalankan hasil build produksi
npm run lint      # Jalankan oxlint
npm run lint:eslint
npm run test      # Jalankan unit & content integrity tests (Vitest)
```

## Pembaruan Konten Terstruktur (Tanpa Admin CMS Runtime)

Seluruh konten website dikelola di repositori pada direktori `lib/content/` agar aman, teraudit di Git, dan bebas dari basis data runtime:

1. **Konstanta & Tautan Resmi**: `lib/content/site-config.ts` (versi terverifikasi, tautan GitHub Releases, email dukungan).
2. **Konten Dwibahasa**: Perbarui `lib/content/id.ts` dan `lib/content/en.ts` secara bersamaan agar paritas Bahasa Indonesia dan Bahasa Inggris tetap terjaga.
3. **Screenshot Asli**: Simpan screenshot baru di `public/images/screenshot/` lalu daftarkan pada array `screenshots` di `id.ts` dan `en.ts`.
4. **Catatan Rilis**: Tambahkan entri rilis resmi pada array `releases` di `id.ts` dan `en.ts` dengan format tanggal `YYYY-MM-DD` dan tautan di bawah `https://github.com/Arxy-Wins/ScanSaku/releases`.
5. **Validasi Otomatis**: Jalankan `npm run test` dan `npm run build` setelah mengubah konten untuk memastikan paritas dwibahasa dan allowlist URL tetap valid.
