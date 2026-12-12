import type { Locale, UseCaseGuide } from "./types";

const USE_CASES_ID: UseCaseGuide[] = [
  {
    slug: "scan-ktp-dan-kartu",
    title: "Cara Scan KTP, ATM, dan Kartu Mahasiswa Bolak-Balik",
    metaTitle: "Cara Scan KTP & Kartu Bolak-Balik Jadi 1 Halaman A4",
    metaDescription:
      "Panduan memindai KTP, ATM, atau kartu mahasiswa depan-belakang dalam satu halaman A4 dengan watermark keamanan dan tanpa internet di ScanSaku.",
    summary:
      "Gabungkan dua sisi kartu (KTP, ATM, atau kartu mahasiswa) ke satu halaman A4 lengkap dengan watermark verifikasi tanpa mengunggah data ke server.",
    directAnswer:
      "Di ScanSaku, Anda dapat memindai KTP atau kartu bolak-balik menggunakan mode Depan belakang pada kamera. Kedua sisi kartu disusun otomatis ke satu halaman A4, dapat diberi watermark seperti \"Hanya untuk verifikasi\", dan seluruh proses berjalan offline tanpa izin internet.",
    highlights: [
      "Deteksi tepi kartu otomatis dengan sudut yang bisa digeser manual.",
      "Mode Depan belakang menyatukan sisi depan dan belakang ke satu halaman A4.",
      "Watermark khusus (mis. \"Hanya untuk verifikasi\") mencegah penyalahgunaan salinan.",
      "Tanpa izin internet dan tanpa server: foto KTP tetap di HP Anda.",
    ],
    steps: [
      {
        title: "Pilih mode Depan belakang",
        detail: "Tekan Scan di beranda lalu pilih mode Depan belakang pada layar kamera.",
      },
      {
        title: "Foto kedua sisi kartu",
        detail: "Potret sisi depan lalu sisi belakang di atas alas berwarna kontras.",
      },
      {
        title: "Atur sudut dan filter",
        detail: "Geser titik kotak biru jika perlu, lalu pilih filter Cerah atau Asli.",
      },
      {
        title: "Tambahkan watermark dan ekspor",
        detail: "Tekan Bagikan, aktifkan Watermark, lalu simpan sebagai PDF atau JPG.",
      },
    ],
    screenshotIds: ["ss-3", "ss-4", "ss-8"],
    faqIds: ["faq-card", "faq-internet", "faq-edge"],
  },
  {
    slug: "scan-ke-pdf-dan-word",
    title: "Scan Dokumen Kertas ke PDF, Word, JPG, atau PNG",
    metaTitle: "Cara Scan Dokumen Kertas ke PDF & Word di Android",
    metaDescription:
      "Ubah foto dokumen kertas menjadi file PDF, Word, JPG, atau PNG yang tajam dengan pilihan ukuran Kecil, Sedang, atau Asli di ScanSaku.",
    summary:
      "Ubah dokumen cetak menjadi berkas PDF, Word, JPG, atau PNG yang rapi, atur ukuran file sesuai kebutuhan unggah, dan gabungkan banyak halaman.",
    directAnswer:
      "ScanSaku mendukung ekspor hasil pindaian ke format PDF, Word, JPG, dan PNG langsung di Android. Anda dapat memindai banyak halaman sekaligus, menerapkan filter Hitam-Putih atau Cerah agar teks tajam, membubuhkan tanda tangan jari, serta memilih ukuran file Kecil, Sedang, atau Asli.",
    highlights: [
      "Empat format keluaran: PDF, Word, JPG, dan PNG.",
      "Pilihan ukuran file (Kecil, Sedang, Asli) untuk batas unggah formulir.",
      "Mode Banyak foto serta fitur tambah dan urutkan halaman.",
      "Filter dokumen (Asli, Cerah, Abu-abu, Hitam-Putih) plus tanda tangan jari.",
    ],
    steps: [
      {
        title: "Potret satu atau banyak halaman",
        detail: "Gunakan mode Satu foto atau Banyak foto, atau impor dari Galeri dan PDF.",
      },
      {
        title: "Pertajam teks dengan filter",
        detail: "Pilih filter Hitam-Putih atau Cerah, lalu putar atau hapus coretan bila perlu.",
      },
      {
        title: "Bubuhkan tanda tangan (opsional)",
        detail: "Tambahkan satu atau lebih tanda tangan jari langsung pada halaman.",
      },
      {
        title: "Pilih format dan ukuran file",
        detail: "Tekan Bagikan, pilih PDF/Word/JPG/PNG dan ukuran Kecil/Sedang/Asli, lalu simpan.",
      },
    ],
    screenshotIds: ["ss-5", "ss-6", "ss-7", "ss-8"],
    faqIds: ["faq-edge", "faq-uninstall"],
  },
  {
    slug: "scanner-dokumen-offline-tanpa-iklan",
    title: "Pemindai Dokumen Android Offline Tanpa Iklan & Tanpa Akun",
    metaTitle: "Scanner Dokumen Android Tanpa Internet, Akun & Iklan",
    metaDescription:
      "ScanSaku bekerja 100% offline di Android 10+ (arm64) tanpa izin internet, tanpa pelacak, tanpa akun, dan tanpa iklan.",
    summary:
      "Alternatif pemindai dokumen yang menjaga privasi penuh karena aplikasi bahkan tidak meminta izin internet di sistem Android.",
    directAnswer:
      "ScanSaku adalah pemindai dokumen Android gratis tanpa iklan, tanpa akun, dan tanpa server. Aplikasi hanya meminta izin kamera dan tidak memiliki izin akses internet, sehingga dokumen Anda tetap tersimpan secara lokal di perangkat dan hanya keluar ketika Anda membagikannya.",
    highlights: [
      "Tidak meminta izin internet (INTERNET permission) di Android.",
      "Satu-satunya izin perangkat yang diminta adalah kamera.",
      "Tanpa akun, tanpa server eksternal, tanpa pelacak, dan bebas iklan.",
      "Sumber terbuka berlisensi PolyForm Noncommercial 1.0.0 di GitHub.",
    ],
    steps: [
      {
        title: "Pasang APK resmi dari GitHub",
        detail: "Unduh ScanSaku.apk dari halaman rilis resmi untuk Android 10+ (64-bit arm64).",
      },
      {
        title: "Pindai tanpa login atau koneksi",
        detail: "Buka aplikasi dan langsung memindai dokumen meski mode pesawat aktif.",
      },
      {
        title: "Rapikan dengan folder & pencarian",
        detail: "Kelompokkan dokumen ke dalam folder dan cari berkas secara lokal.",
      },
      {
        title: "Cadangkan dokumen penting ke Download",
        detail: "Gunakan Simpan ke Download agar berkas tidak ikut terhapus saat uninstall.",
      },
    ],
    screenshotIds: ["ss-1", "ss-2", "ss-9", "ss-10"],
    faqIds: ["faq-internet", "faq-uninstall", "faq-requirements"],
  },
];

const USE_CASES_EN: UseCaseGuide[] = [
  {
    slug: "scan-id-cards",
    title: "How to Scan Front & Back ID, Bank, or Student Cards",
    metaTitle: "Scan Front & Back ID Cards onto One A4 Page in Android",
    metaDescription:
      "Scan both sides of an ID, bank, or student card onto one A4 page with verification watermarks and offline privacy in ScanSaku.",
    summary:
      "Combine both sides of a card onto a single A4 page with an optional verification watermark, processed offline without sending photos to any server.",
    directAnswer:
      "In ScanSaku, switch to Front & back mode on the camera screen to scan both sides of an ID, bank, or student card onto one A4 page. You can add a watermark such as \"For verification only\" and everything runs offline without internet permission.",
    highlights: [
      "Automatic card edge detection with draggable corner handles.",
      "Front & back mode places both sides cleanly onto one A4 page.",
      "Custom watermark (e.g., \"For verification only\") protects sensitive copies.",
      "Zero internet permission and zero servers: card photos stay on your phone.",
    ],
    steps: [
      {
        title: "Choose Front & back mode",
        detail: "Tap Scan on the home screen and select Front & back in the camera.",
      },
      {
        title: "Capture both card sides",
        detail: "Photograph the front and back sides on a contrasting background.",
      },
      {
        title: "Adjust corners and filter",
        detail: "Drag any blue corner handle if needed and pick Bright or Original.",
      },
      {
        title: "Add watermark and export",
        detail: "Tap Share, enable Watermark, and export or save as PDF or JPG.",
      },
    ],
    screenshotIds: ["ss-3", "ss-4", "ss-8"],
    faqIds: ["faq-card", "faq-internet", "faq-edge"],
  },
  {
    slug: "scan-to-pdf-and-word",
    title: "Scan Paper Documents to PDF, Word, JPG, or PNG",
    metaTitle: "Scan Documents to PDF & Word Offline on Android",
    metaDescription:
      "Convert paper photos into crisp PDF, Word, JPG, or PNG files with Small, Medium, or Original size presets in ScanSaku.",
    summary:
      "Turn paper pages into sharp PDF, Word, JPG, or PNG documents, control output file size, and merge multiple pages on Android.",
    directAnswer:
      "ScanSaku exports scanned documents to PDF, Word, JPG, and PNG directly on Android. You can scan multi-page packets, apply Black & White or Bright filters for crisp text, add finger signatures, and choose Small, Medium, or Original file size.",
    highlights: [
      "Four export formats: PDF, Word, JPG, and PNG.",
      "Selectable file sizes (Small, Medium, Original) for upload limits.",
      "Multi-page scanning plus page reordering and document merging.",
      "Color filters (Original, Bright, Grayscale, Black & White) and finger signatures.",
    ],
    steps: [
      {
        title: "Capture one or multiple pages",
        detail: "Use Single or Multi-page mode, or import existing photos and PDFs.",
      },
      {
        title: "Sharpen text with filters",
        detail: "Apply Black & White or Bright, rotate/flip, or erase unwanted marks.",
      },
      {
        title: "Sign with your finger (optional)",
        detail: "Add one or more finger signatures directly onto any page.",
      },
      {
        title: "Pick format and file size",
        detail: "Tap Share, choose PDF/Word/JPG/PNG and size preset, then save.",
      },
    ],
    screenshotIds: ["ss-5", "ss-6", "ss-7", "ss-8"],
    faqIds: ["faq-edge", "faq-uninstall"],
  },
  {
    slug: "offline-private-scanner",
    title: "Offline Android Document Scanner with No Ads & No Account",
    metaTitle: "Offline Android Document Scanner Without Internet or Ads",
    metaDescription:
      "ScanSaku runs 100% offline on Android 10+ (arm64) with no internet permission, no trackers, no account, and no ads.",
    summary:
      "A privacy-first Android document scanner that does not even request internet permission in the operating system.",
    directAnswer:
      "ScanSaku is a free Android document scanner with no ads, no account, and no backend servers. It requests only camera access and holds no internet permission, ensuring your documents remain strictly on your device unless you actively share them.",
    highlights: [
      "No Android internet permission requested.",
      "Camera access is the only device permission required.",
      "No accounts, no external servers, no trackers, and no ads.",
      "Open source under PolyForm Noncommercial 1.0.0 on GitHub.",
    ],
    steps: [
      {
        title: "Install the official GitHub APK",
        detail: "Download ScanSaku.apk from official releases for Android 10+ (64-bit arm64).",
      },
      {
        title: "Scan without login or network",
        detail: "Open ScanSaku and scan documents anytime, even in airplane mode.",
      },
      {
        title: "Organize with folders & search",
        detail: "Group scans into folders and search locally in seconds.",
      },
      {
        title: "Back up important files to Downloads",
        detail: "Use Save to Downloads so files stay safe if you uninstall the app.",
      },
    ],
    screenshotIds: ["ss-1", "ss-2", "ss-9", "ss-10"],
    faqIds: ["faq-internet", "faq-uninstall", "faq-requirements"],
  },
];

export function getUseCases(locale: Locale): UseCaseGuide[] {
  return locale === "id" ? USE_CASES_ID : USE_CASES_EN;
}

export function getUseCaseBySlug(
  locale: Locale,
  slug: string
): UseCaseGuide | undefined {
  return getUseCases(locale).find((item) => item.slug === slug);
}

export function getAllUseCasePairs(): { idSlug: string; enSlug: string }[] {
  return USE_CASES_ID.map((item, idx) => ({
    idSlug: item.slug,
    enSlug: USE_CASES_EN[idx]?.slug ?? item.slug,
  }));
}
