# Feature Specification: Website Resmi ScanSaku (scansaku-web)

**Feature Branch**: `001-scansaku-official-website`  
**Created**: 2026-12-12  
**Status**: Draft  
**Input**: Official website profesional untuk aplikasi Android ScanSaku berdasarkan dokumentasi resmi `docs/README-ScanSaku.md` dan `https://github.com/Arxy-Wins/ScanSaku`.

## Clarifications

### Session 2026-12-12

- Q: Should the official website organize its 9 core sections as separate dedicated pages (multi-page) or as one scrollable landing page? → A: Dedicated multi-page routes (Homepage as overview + separate pages for Features, Screenshots, About, How To Use, Updates, Download, Contact, Privacy Policy).
- Q: Which language should be the default in bilingual mode (Indonesian and English)? → A: Indonesian (`id`) as the default language at `/` (redirecting to `/id`), with a switcher to English (`/en`).

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Memahami Nilai Aplikasi & Mengunduh ScanSaku Secara Resmi (Priority: P1)

Calon pengguna mengunjungi halaman utama (Homepage) untuk memahami apa itu ScanSaku, melihat tampilan asli aplikasi melalui ikon dan screenshot nyata, meninjau ringkasan fitur unggulan, lalu melanjutkan ke halaman unduh (Download Page) untuk mendapatkan APK resmi yang terverifikasi beserta panduan instalasi dan informasi keamanan.

**Why this priority**: Tujuan utama website resmi adalah membangun kepercayaan dan mengonversi pengunjung menjadi pengguna aplikasi Android ScanSaku melalui sumber unduhan resmi yang aman dan terverifikasi.

**Independent Test**: Pengunjung dapat membuka Homepage, membaca identitas dan ringkasan fitur ScanSaku, mengklik CTA unduh menuju Download Page, memverifikasi kecocokan perangkat (Android 10+, 64-bit arm64), dan mengakses tautan unduhan resmi GitHub Releases tanpa menemui klaim atau tautan yang tidak terverifikasi.

**Acceptance Scenarios**:

1. **Given** pengunjung membuka Homepage di perangkat smartphone, tablet, atau desktop, **When** halaman selesai dimuat, **Then** pengunjung melihat nama "ScanSaku", tagline resmi ("Pemindai dokumen untuk Android. Gratis, tanpa iklan, tanpa akun, dan jalan tanpa internet."), ikon aplikasi, screenshot aplikasi asli (jika tersedia), ringkasan fitur unggulan, dan tombol CTA Download yang jelas.
2. **Given** pengunjung mengklik CTA Download dari Homepage atau navigasi utama, **When** halaman Download terbuka, **Then** pengunjung melihat ikon, nama aplikasi, persyaratan minimum yang terverifikasi (Android 10+, perangkat 64-bit arm64), tautan unduhan resmi (`https://github.com/Arxy-Wins/ScanSaku/releases/latest/download/ScanSaku.apk` dan daftar rilis di GitHub Releases), serta informasi ukuran/versi hanya jika data terverifikasi tersedia.
3. **Given** pengunjung belum pernah memasang APK di luar Play Store, **When** membaca bagian keamanan dan instalasi di halaman Download, **Then** pengunjung mendapatkan instruksi langkah demi langkah pemasangan APK resmi serta penjelasan bahwa aplikasi tidak memiliki izin internet dan bebas pelacak.

---

### User Story 2 - Menjelajahi Fitur Lengkap & Galeri Screenshot Asli (Priority: P1)

Calon pengguna dan pengguna aktif ingin mengetahui kemampuan ScanSaku secara menyeluruh sebelum mengunduh atau untuk memaksimalkan penggunaannya melalui halaman/bagian App Features dan App Screenshots yang responsif dan interaktif.

**Why this priority**: Kredibilitas produk bergantung pada transparansi fitur nyata dan bukti visual dari tampilan aplikasi yang sebenarnya.

**Independent Test**: Pengunjung dapat menelusuri keempat kategori fitur ScanSaku beserta deskripsi manfaatnya, serta membuka galeri screenshot untuk melihat pratinjau gambar berukuran penuh beserta deskripsi tiap layar.

**Acceptance Scenarios**:

1. **Given** pengunjung membuka halaman App Features, **When** menelusuri daftar fitur, **Then** sistem menampilkan seluruh fitur terverifikasi dalam 4 kategori: Memindai (deteksi tepi kertas/kartu otomatis dengan sudut dapat digeser, mode Satu foto/Banyak foto/Depan belakang, impor foto galeri/PDF), Mengedit (filter Asli/Cerah/Abu-abu/Hitam-Putih, putar & balik, tanda tangan jari multipel, penghapus), Membagikan (ekspor PDF/Word/JPG/PNG dengan pilihan ukuran file, watermark, gabung dokumen), dan Merapikan (folder & pencarian, mode terang/gelap, bahasa Indonesia & Inggris).
2. **Given** pengunjung membuka galeri App Screenshots, **When** memilih salah satu screenshot asli aplikasi, **Then** pratinjau gambar (preview/lightbox) terbuka dengan tampilan jelas, keterangan layar yang sesuai, dan navigasi antar gambar yang berfungsi di layar sentuh maupun keyboard.
3. **Given** aset screenshot belum lengkap atau sebagian belum tersedia, **When** galeri ditampilkan, **Then** sistem hanya menampilkan screenshot asli yang tersedia dan tidak menampilkan gambar palsu atau mockup fiktif.

---

### User Story 3 - Mempelajari Cara Penggunaan, FAQ, & Pemecahan Masalah (Priority: P2)

Pengguna baru maupun pengguna aktif membutuhkan panduan praktis mulai dari mengunduh, memasang APK, memindai dokumen dengan hasil optimal, mengedit, mengekspor, hingga mencari solusi kendala umum melalui FAQ dan troubleshooting.

**Why this priority**: Mengurangi kebingungan pengguna saat instalasi APK dan penggunaan pertama kali, sekaligus menekan pertanyaan dukungan berulang.

**Independent Test**: Pengguna dapat mengikuti panduan instalasi dan tutorial 4 langkah utama penggunaan ScanSaku (Scan, Periksa kotak biru, Edit & Selesai, Bagikan) serta menemukan jawaban pada bagian FAQ dan troubleshooting.

**Acceptance Scenarios**:

1. **Given** pengguna membuka halaman How To Use, **When** membaca panduan instalasi dan pemakaian, **Then** pengguna melihat panduan unduh & pasang APK (termasuk izin pemasangan sumber tidak dikenal dan syarat Android 10+ arm64) serta 4 langkah pemakaian utama sesuai dokumentasi resmi.
2. **Given** pengguna mengalami kendala umum (misalnya hasil deteksi tepi kurang pas atau khawatir dokumen hilang saat hapus aplikasi), **When** membuka bagian FAQ & Troubleshooting, **Then** pengguna menemukan jawaban yang akurat (misalnya tips alas kontras & cahaya cukup, menggeser titik kotak biru, serta peringatan penyimpanan lokal yang terhapus saat uninstall).

---

### User Story 4 - Meninjau Informasi Aplikasi, Kebijakan Privasi, & Riwayat Pembaruan (Priority: P2)

Pengguna yang peduli pada privasi, keaslian proyek, dan perkembangan aplikasi ingin memeriksa informasi resmi tentang ScanSaku (About Application), kebijakan privasi (Privacy Policy), serta catatan rilis versi (App Updates).

**Why this priority**: Keunggulan utama ScanSaku adalah privasi tanpa internet dan tanpa pelacak; transparansi informasi aplikasi, lisensi, dan riwayat rilis memperkuat kepercayaan pengguna.

**Independent Test**: Pengunjung dapat mengakses halaman About, Privacy Policy, dan App Updates, serta memverifikasi bahwa seluruh informasi teknis, izin perangkat, penyimpanan data, lisensi, dan catatan rilis konsisten dengan dokumentasi dan rilis resmi ScanSaku.

**Acceptance Scenarios**:

1. **Given** pengunjung membuka halaman About Application, **When** membaca profil aplikasi, **Then** pengunjung melihat tujuan pengembangan ScanSaku, platform (Android 10+ arm64), teknologi resmi yang tercantum (Kotlin & Jetpack Compose), lisensi (PolyForm Noncommercial 1.0.0), tautan repositori resmi (`https://github.com/Arxy-Wins/ScanSaku`), dan informasi versi jika terverifikasi, tanpa identitas developer fiktif.
2. **Given** pengunjung membuka halaman Privacy Policy, **When** membaca kebijakan data, **Then** kebijakan secara jelas menyatakan bahwa ScanSaku tidak meminta izin internet, hanya meminta izin kamera, tanpa akun, tanpa server, tanpa pelacak, tanpa iklan, dan menyimpan dokumen di ruang pribadi perangkat (terhapus jika aplikasi dihapus).
3. **Given** pengunjung membuka halaman App Updates, **When** melihat riwayat pembaruan, **Then** sistem menampilkan catatan rilis resmi (nomor versi, tanggal rilis, fitur baru, perbaikan, peningkatan) yang bersumber dari rilis resmi aplikasi, dan menampilkan status informasi yang jujur jika belum ada catatan tambahan selain rilis yang tersedia.

---

### User Story 5 - Menghubungi Pengelola, Melaporkan Bug, & Mendukung ScanSaku (Priority: P3)

Pengguna yang menemukan bug, ingin memberi saran fitur, membutuhkan bantuan lanjutan, atau ingin mendukung pengembangan ScanSaku mengakses halaman Contact & Support.

**Why this priority**: Menyediakan kanal komunikasi resmi yang jelas dan terarah agar umpan balik pengguna masuk ke saluran yang benar.

**Independent Test**: Pengguna dapat menemukan email dukungan resmi (`scansaku.official@gmail.com`), tautan pelaporan bug ke GitHub Issues, akses cepat ke FAQ, serta formulir kontak yang berfungsi sesuai mekanisme yang disepakati.

**Acceptance Scenarios**:

1. **Given** pengguna membuka halaman Contact & Support, **When** ingin melaporkan bug atau memberi saran, **Then** pengguna melihat tautan langsung ke GitHub Issues (`https://github.com/Arxy-Wins/ScanSaku/issues`), alamat email resmi `scansaku.official@gmail.com`, dan opsi dukungan sukarela resmi (Trakteer) sesuai README.
2. **Given** pengguna mengisi formulir kontak dengan data yang valid (nama/subjek, email, kategori pesan, dan isi pesan), **When** mengirim pesan, **Then** sistem memvalidasi seluruh kolom wajib dan membuka draf email terisi menuju `scansaku.official@gmail.com` (`mailto:`) atau mengarahkan pelaporan bug ke GitHub Issues (`https://github.com/Arxy-Wins/ScanSaku/issues`) tanpa menyimpan atau memproses pesan pengguna di server website.

---

### User Story 6 - Mengelola & Memperbarui Konten Resmi ScanSaku (Priority: P3)

Pengelola website perlu memperbarui informasi rilis aplikasi, daftar fitur, screenshot baru, panduan, FAQ, dan informasi unduhan seiring berkembangnya aplikasi Android ScanSaku.

**Why this priority**: Memastikan website tetap sinkron dengan aplikasi Android tanpa risiko informasi kedaluwarsa atau kesalahan publikasi.

**Independent Test**: Pengelola dapat memperbarui item konten (seperti versi rilis baru, FAQ, atau screenshot) melalui mekanisme pengelolaan konten yang disepakati, dan perubahan langsung tercermin secara akurat pada halaman publik yang relevan.

**Acceptance Scenarios**:

1. **Given** aplikasi Android ScanSaku merilis versi baru, **When** pengelola memperbarui data rilis, changelog, dan informasi unduhan, **Then** halaman Download dan App Updates menampilkan informasi terbaru secara konsisten tanpa duplikasi manual di banyak tempat.
2. **Given** pengelola ingin mengubah informasi aplikasi, fitur, screenshot, changelog, panduan, FAQ, atau informasi unduhan, **When** pengelola memperbarui berkas konten terstruktur di repositori, **Then** sistem menyajikan perubahan secara konsisten di seluruh halaman terkait tanpa memerlukan Admin Dashboard web runtime, sistem autentikasi admin, maupun basis data terpisah.

---

### Edge Cases

- **Data Aplikasi Belum Tersedia/Tidak Diketahui**: Bagaimana sistem menampilkan informasi seperti ukuran file APK, nomor versi spesifik, atau tanggal rilis jika belum tersedia dari sumber resmi? Sistem MUST menyembunyikan metrik tersebut atau menampilkan keterangan resmi yang mengarahkan ke halaman GitHub Releases, bukan mengisi dengan angka perkiraan.
- **Tautan Unduhan Tidak Terverifikasi**: Sistem MUST menolak atau tidak menampilkan tautan unduhan pihak ketiga yang tidak berasal dari repositori/rilis resmi `Arxy-Wins/ScanSaku`.
- **Aset Screenshot Kosong atau Gagal Dimuat**: Jika gambar screenshot gagal dimuat atau belum tersedia, tata letak galeri tidak boleh rusak dan tidak boleh diganti dengan gambar stok generik yang menyesatkan.
- **Layar Kecil & Konektivitas Lambat**: Pada smartphone dengan layar sempit atau koneksi lambat, navigasi utama, gambar screenshot, dan CTA download harus tetap terbaca, tidak terpotong (overflow), dan dapat diakses.
- **Input Formulir Kontak Tidak Valid / Spam**: Jika formulir kontak interaktif tersedia, input kosong, format email tidak valid, atau pengiriman berulang yang mencurigakan harus ditolak dengan pesan kesalahan yang jelas dan ramah pengguna.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Website MUST merepresentasikan secara eksklusif satu produk, yaitu aplikasi Android **ScanSaku** (`https://github.com/Arxy-Wins/ScanSaku`).
- **FR-002**: Website MUST menggunakan arsitektur halaman terpisah (dedicated multi-page routes) dengan navigasi yang jelas dan konsisten menuju seluruh 9 area inti: Homepage (ringkasan utama), App Features, App Screenshots, About Application, How To Use, App Updates, Download Page, Contact & Support, dan Privacy Policy, masing-masing dengan URL dan metadata SEO tersendiri.
- **FR-003**: Homepage MUST menampilkan identitas aplikasi (nama, tagline, deskripsi singkat), ikon resmi, screenshot aplikasi asli (bila tersedia), ringkasan fitur unggulan, dan CTA Download yang jelas.
- **FR-004**: Halaman App Features MUST menampilkan seluruh fitur nyata ScanSaku (Memindai, Mengedit, Membagikan, Merapikan) beserta deskripsi manfaatnya, tanpa menambahkan fitur yang tidak ada di dokumentasi atau source code aplikasi Android.
- **FR-005**: Halaman App Screenshots MUST menampilkan galeri responsif berisi screenshot asli aplikasi dengan fitur pratinjau gambar (preview) dan deskripsi singkat per gambar.
- **FR-006**: Halaman About Application MUST menampilkan tujuan aplikasi, platform dan kompatibilitas (Android 10+, 64-bit arm64), lisensi (`PolyForm Noncommercial 1.0.0`), serta tautan resmi repositori tanpa mengarang identitas developer, rating, atau jumlah pengguna.
- **FR-007**: Halaman How To Use MUST menyediakan panduan unduh & instalasi APK, tutorial penggunaan fitur utama, serta bagian FAQ dan troubleshooting.
- **FR-008**: Halaman App Updates MUST menampilkan riwayat rilis versi aplikasi (versi, tanggal rilis, fitur baru, perbaikan bug, peningkatan performa) yang bersumber dari rilis resmi aplikasi.
- **FR-009**: Halaman Download MUST menampilkan ikon, nama aplikasi, syarat minimum perangkat (Android 10+, arm64), versi dan ukuran file (hanya jika diketahui/terverifikasi), tautan unduhan resmi terverifikasi (`https://github.com/Arxy-Wins/ScanSaku/releases/latest/download/ScanSaku.apk` dan halaman Releases), serta informasi keamanan & cara instalasi.
- **FR-010**: Halaman Contact & Support MUST menampilkan saluran dukungan resmi (`scansaku.official@gmail.com` dan GitHub Issues), FAQ ringkas, serta formulir kontak tervalidasi di sisi klien yang menghasilkan draf email (`mailto:scansaku.official@gmail.com`) atau mengarahkan laporan bug ke GitHub Issues tanpa menyimpan data pesan di server.
- **FR-011**: Halaman Privacy Policy MUST menjelaskan kebijakan pengumpulan, penggunaan, penyimpanan, dan perlindungan data secara akurat sesuai perilaku nyata ScanSaku (tanpa izin internet, hanya izin kamera, tanpa akun/server/pelacak/iklan, penyimpanan lokal di ruang pribadi aplikasi).
- **FR-012**: Website MUST menerapkan desain responsif (smartphone, tablet, desktop), praktik aksesibilitas (navigasi keyboard, kontras memadai, teks alternatif gambar), struktur SEO yang baik (metadata, heading semantik, Open Graph), serta optimasi performa dan keamanan web.
- **FR-013**: Website MUST mendukung mode dwibahasa dengan **Bahasa Indonesia (`id`) sebagai bahasa default** dan **Bahasa Inggris (`en`)** sebagai bahasa kedua melalui pengalih bahasa yang mudah diakses serta metadata SEO (`hreflang`) yang sesuai untuk masing-masing bahasa.
- **FR-014**: Seluruh konten website (informasi aplikasi, fitur, screenshot, changelog, panduan, FAQ, informasi unduhan) MUST dikelola melalui sumber konten terstruktur berbasis file di repositori tanpa Admin Dashboard runtime dan tanpa backend/database konten terpisah.

### Key Entities *(include if feature involves data)*

- **ApplicationProfile**: Informasi inti aplikasi ScanSaku (nama, tagline, deskripsi, ikon, persyaratan Android minimum, arsitektur, lisensi, tautan repositori resmi, kontak resmi).
- **FeatureItem**: Kategori fitur (Memindai, Mengedit, Membagikan, Merapikan), nama fitur, deskripsi manfaat, dan referensi screenshot opsional.
- **ScreenshotAsset**: Gambar screenshot asli aplikasi, judul, deskripsi layar, urutan tampil, dan teks alternatif aksesibilitas.
- **ReleaseNote**: Nomor versi rilis, tanggal rilis, daftar fitur baru, perbaikan bug, peningkatan performa, ukuran APK terverifikasi (opsional), dan tautan unduhan resmi.
- **GuideAndFAQ**: Judul panduan/pertanyaan, kategori (Instalasi, Pemakaian, Troubleshooting, Privasi), isi langkah/jawaban, dan urutan tampil.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% informasi fitur, izin perangkat, kompatibilitas, lisensi, dan tautan unduhan pada seluruh halaman website cocok dan dapat diverifikasi terhadap dokumentasi resmi `docs/README-ScanSaku.md` dan repositori `Arxy-Wins/ScanSaku` (0 klaim/fitur/rating/identitas yang dikarang).
- **SC-002**: Pengunjung baru dapat menemukan tautan unduhan resmi ScanSaku dan persyaratan perangkat dari Homepage dalam maksimal 2 klik dan waktu kurang dari 30 detik.
- **SC-003**: Seluruh halaman inti dapat diakses dan digunakan tanpa horizontal overflow atau elemen terpotong pada viewport smartphone (360px), tablet (768px), dan desktop (1280px+).
- **SC-004**: Halaman publik memenuhi standar kualitas web (aksesibilitas, SEO dasar, performa muat cepat, dan bebas kebocoran data sensitif/tautan tidak terverifikasi) dengan skor audit kualitas **Lighthouse >= 90** pada kategori Performance, Accessibility, Best Practices, dan SEO saat pengujian pra-rilis.
- **SC-005**: Pembaruan data aplikasi (misalnya rilis versi baru, FAQ, atau screenshot) dapat dilakukan melalui satu sumber data terstruktur tanpa harus mengubah banyak halaman secara manual.

## Assumptions

- Sumber kebenaran utama konten aplikasi adalah `docs/README-ScanSaku.md` dan repositori publik `https://github.com/Arxy-Wins/ScanSaku` (beserta GitHub Releases resminya).
- Saat ini ScanSaku didistribusikan melalui GitHub Releases (`ScanSaku.apk`); tautan Google Play Store tidak ditampilkan sebelum aplikasi benar-benar tersedia secara resmi di Google Play Store.
- Screenshot asli aplikasi ScanSaku akan disediakan oleh pemilik proyek sebelum atau saat fase implementasi visual; sistem tidak akan menggunakan screenshot tiruan.
- Evaluasi kebutuhan backend dan admin dashboard pada tahap perencanaan teknis (`/speckit-plan`) akan mempertimbangkan prinsip kesederhanaan, keamanan, dan keterpeliharaan sesuai konstitusi proyek serta keputusan klarifikasi pengguna.
