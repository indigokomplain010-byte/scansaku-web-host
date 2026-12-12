import type { SiteContent } from "./types";
import { idScreenshots } from "./screenshots-id";
import { OFFICIAL_SITE_CONFIG } from "./site-config";

export const idContent: SiteContent = {
  locale: "id",
  profile: {
    name: OFFICIAL_SITE_CONFIG.appName,
    tagline:
      "Pemindai dokumen untuk Android. Gratis, tanpa iklan, tanpa akun, dan jalan tanpa internet.",
    description:
      "Ubah foto kertas atau kartu jadi PDF, Word, JPG, atau PNG. Tepi terdeteksi otomatis dan semua diproses di HP tanpa internet.",
    iconPath: OFFICIAL_SITE_CONFIG.iconPath,
    minAndroidVersion: OFFICIAL_SITE_CONFIG.minAndroidVersion,
    architecture: OFFICIAL_SITE_CONFIG.architecture,
    techStack: [...OFFICIAL_SITE_CONFIG.techStack],
    licenseName: OFFICIAL_SITE_CONFIG.licenseName,
    licenseSummary: [
      "Boleh dipakai, disalin, diubah, diperbaiki, dan dibagikan gratis.",
      "Tidak boleh dijual atau dipasangi iklan.",
      "Versi modifikasi yang dibagikan wajib memakai nama dan logo lain agar tidak dikira ScanSaku resmi.",
    ],
    repoUrl: OFFICIAL_SITE_CONFIG.repoUrl,
    releasesUrl: OFFICIAL_SITE_CONFIG.releasesUrl,
    latestApkUrl: OFFICIAL_SITE_CONFIG.latestApkUrl,
    issuesUrl: OFFICIAL_SITE_CONFIG.issuesUrl,
    supportEmail: OFFICIAL_SITE_CONFIG.supportEmail,
    donationUrl: OFFICIAL_SITE_CONFIG.donationUrl,
    latestVersion: OFFICIAL_SITE_CONFIG.latestVersion,
    apkSizeLabel: OFFICIAL_SITE_CONFIG.apkSizeLabel,
  },
  nav: [
    { key: "home", label: "Beranda", href: "/id" },
    { key: "features", label: "Fitur", href: "/id/features" },
    { key: "screenshots", label: "Screenshot", href: "/id/screenshots" },
    { key: "howToUse", label: "Cara Pakai", href: "/id/how-to-use" },
    { key: "updates", label: "Pembaruan", href: "/id/updates" },
    { key: "about", label: "Tentang", href: "/id/about" },
    { key: "contact", label: "Kontak", href: "/id/contact" },
    { key: "privacy", label: "Privasi", href: "/id/privacy" },
    { key: "download", label: "Unduh APK", href: "/id/download" },
  ],
  pages: {
    home: {
      title: "ScanSaku: Pemindai Dokumen Android Gratis & Offline",
      description:
        "Pemindai dokumen Android gratis, tanpa iklan, tanpa akun, dan bekerja tanpa internet. Ekspor ke PDF, Word, JPG, atau PNG.",
      heading: "ScanSaku",
      subheading:
        "Pemindai dokumen untuk Android. Gratis, tanpa iklan, tanpa akun, dan jalan tanpa internet.",
    },
    features: {
      title: "Fitur Lengkap",
      description:
        "Daftar lengkap fitur memindai, mengedit, membagikan, dan merapikan dokumen di aplikasi Android ScanSaku.",
      heading: "Fitur Lengkap ScanSaku",
      subheading:
        "Pindai kertas atau kartu, rapikan hasil, dan ekspor dokumen secara luring.",
    },
    screenshots: {
      title: "Galeri Screenshot Asli",
      description:
        "Tampilan asli aplikasi Android ScanSaku: beranda terang & gelap, kamera deteksi tepi, editor filter, hingga ekspor dokumen.",
      heading: "Screenshot Aplikasi Asli",
      subheading: "Tampilan asli ScanSaku dari proses pindai hingga simpan.",
    },
    about: {
      title: "Tentang Aplikasi",
      description:
        "Tujuan pengembangan, spesifikasi platform Android 10+, teknologi Kotlin & Jetpack Compose, serta lisensi PolyForm Noncommercial 1.0.0.",
      heading: "Tentang ScanSaku",
      subheading: "Pemindai dokumen lokal untuk Android tanpa server dan tanpa iklan.",
    },
    howToUse: {
      title: "Cara Pakai, FAQ & Pemecahan Masalah",
      description:
        "Panduan mengunduh dan memasang APK ScanSaku, 4 langkah memindai dokumen, serta tanya jawab umum.",
      heading: "Cara Pakai & FAQ",
      subheading: "Panduan pasang APK, cara memindai, dan tanya jawab.",
    },
    updates: {
      title: "Riwayat Pembaruan",
      description:
        "Catatan rilis resmi, fitur baru, perbaikan bug, dan peningkatan performa aplikasi Android ScanSaku.",
      heading: "Pembaruan Aplikasi",
      subheading: "Catatan rilis resmi dari repositori GitHub ScanSaku.",
    },
    download: {
      title: "Unduh APK Resmi untuk Android",
      description:
        "Unduh ScanSaku APK resmi dari GitHub Releases. Syarat minimum Android 10+ 64-bit (arm64), bebas iklan, dan tanpa izin internet.",
      heading: "Unduh ScanSaku untuk Android",
      subheading: "Unduh APK resmi langsung dari GitHub Releases.",
    },
    contact: {
      title: "Kontak & Bantuan",
      description:
        "Hubungi pengelola ScanSaku melalui email resmi, laporkan bug di GitHub Issues, atau lihat FAQ bantuan pengguna.",
      heading: "Kontak & Dukungan",
      subheading: "Laporkan bug atau kirim saran lewat saluran resmi.",
    },
    privacy: {
      title: "Kebijakan Privasi",
      description:
        "ScanSaku tidak meminta izin internet, tanpa akun, tanpa server, dan tanpa pelacak. Dokumen disimpan secara lokal di perangkat Anda.",
      heading: "Kebijakan Privasi",
      subheading: "Penjelasan izin perangkat dan penyimpanan lokal di ScanSaku.",
    },
  },
  home: {
    primaryCta: "Unduh APK Resmi",
    secondaryCta: "Lihat Semua Fitur",
    highlightsTitle: "Fitur Inti ScanSaku",
    highlightsSubtitle:
      "Memindai, mengedit, membagikan, dan merapikan dokumen langsung di HP.",
    privacyBannerTitle: "Semua Proses Berjalan di HP",
    privacyBannerPoints: [
      "Tanpa izin internet. Foto tidak pernah keluar dari HP kecuali Anda bagikan.",
      "Hanya meminta izin kamera.",
      "Tanpa akun, server, pelacak, dan iklan.",
    ],
    screenshotsPreviewTitle: "Tampilan Asli Aplikasi",
    screenshotsPreviewCta: "Lihat Semua 10 Screenshot",
    workflowTitle: "Alur Kerja ScanSaku",
    workflowSubtitle:
      "Empat tahap ringkas dari kamera hingga dokumen PDF atau JPEG siap kirim.",
    workflowViewScreenshotLabel: "Buka di galeri screenshot",
    workflowStages: [
      {
        id: "capture",
        stepNumber: 1,
        tabLabel: "Kamera & Mode",
        title: "Ambil Dokumen dengan Mode Terarah",
        description:
          "Pilih mode sesuai kebutuhan, mulai dari Dokumen, KTP/Kartu, Buku, hingga Scan Banyak Halaman langsung dari kamera.",
        highlights: [
          "Tersedia mode Dokumen, KTP, Buku, dan Batch",
          "Dapat mengambil ulang atau impor dari galeri",
        ],
        screenshotId: "ss-3",
      },
      {
        id: "edge-detect",
        stepNumber: 2,
        tabLabel: "Deteksi Tepi",
        title: "Deteksi Tepi & Koreksi Perspektif Otomatis",
        description:
          "ScanSaku mendeteksi empat sudut dokumen secara otomatis agar hasil pindaian lurus dan rapi tanpa bagian latar meja.",
        highlights: [
          "Penyesuaian 4 titik sudut secara presisi",
          "Koreksi perspektif otomatis di perangkat",
        ],
        screenshotId: "ss-4",
      },
      {
        id: "filter",
        stepNumber: 3,
        tabLabel: "Filter Dokumen",
        title: "Tingkatkan Keterbacaan Teks",
        description:
          "Pilih prasetel filter seperti Magic Color, Grayscale, atau Hitam-Putih agar tulisan tampak kontras dan mudah dibaca.",
        highlights: [
          "Pratinjau langsung sebelum disimpan",
          "Atur kecerahan, kontras, dan rotasi halaman",
        ],
        screenshotId: "ss-6",
      },
      {
        id: "export",
        stepNumber: 4,
        tabLabel: "Ekspor PDF/JPEG",
        title: "Simpan & Bagikan Sesuai Ukuran",
        description:
          "Ekspor satu atau banyak halaman menjadi PDF atau JPEG dengan estimasi ukuran file, kompresi, dan opsi watermark.",
        highlights: [
          "Kontrol kualitas dan estimasi ukuran file",
          "Siap dibagikan atau disimpan lokal ke folder",
        ],
        screenshotId: "ss-8",
      },
    ],
  },
  featuresPage: {
    viewScreenshotLabel: "Lihat screenshot terkait",
  },
  screenshotsPage: {
    emptyMessage:
      "Galeri screenshot asli sedang disiapkan. Anda dapat meninjau repositori resmi ScanSaku di GitHub.",
    closeLabel: "Tutup pratinjau",
    prevLabel: "Screenshot sebelumnya",
    nextLabel: "Screenshot berikutnya",
  },
  aboutPage: {
    purposeTitle: "Mengapa ScanSaku Dibuat",
    purposeParagraphs: [
      "ScanSaku mengubah foto kertas atau kartu menjadi dokumen rapi dengan deteksi tepi otomatis, lalu mengekspornya ke PDF, Word, JPG, atau PNG.",
      "Semua proses berjalan lokal di HP. Aplikasi tidak meminta izin internet sehingga dokumen tidak keluar tanpa tindakan Anda.",
    ],
    specsTitle: "Informasi Teknis & Lisensi",
    techStackLabel: "Teknologi Aplikasi",
    platformLabel: "Minimum Android",
    architectureLabel: "Arsitektur Perangkat",
    licenseLabel: "Lisensi",
    repoLabel: "Repositori Resmi",
    buildFromSourceTitle: "Membangun dari Kode Sumber",
    buildFromSourceNote:
      "Kode sumber tersedia di GitHub dan dapat dibangun dengan JDK 17 serta Android SDK (platform 37).",
  },
  howToUsePage: {
    installTitle: "1. Unduh dan Pasang APK",
    usageTitle: "2. Empat Langkah Memindai Dokumen",
    faqTitle: "3. FAQ & Pemecahan Masalah",
    faqCategories: {
      install: "Instalasi",
      usage: "Penggunaan",
      privacy: "Privasi & Data",
      troubleshooting: "Pemecahan Masalah",
    },
  },
  updatesPage: {
    emptyMessage:
      "Catatan rilis terperinci tersedia langsung pada halaman GitHub Releases resmi ScanSaku.",
    addedLabel: "Fitur Baru",
    fixedLabel: "Perbaikan Bug",
    improvedLabel: "Peningkatan",
    viewReleaseLabel: "Buka Halaman Rilis GitHub",
  },
  downloadPage: {
    downloadButtonLabel: "Unduh ScanSaku.apk (Rilis Terbaru)",
    allReleasesLabel: "Lihat Semua Versi di GitHub Releases",
    versionLabel: "Versi Terverifikasi",
    versionFallback: "Lihat versi terbaru di GitHub Releases",
    sizeLabel: "Ukuran File APK",
    sizeFallback: "Tercantum di halaman rilis GitHub",
    requirementsTitle: "Persyaratan Perangkat",
    securityTitle: "Keamanan & Keaslian Berkas",
    securityPoints: [
      "Tautan unduhan hanya mengarah ke rilis resmi github.com/Arxy-Wins/ScanSaku.",
      "Aplikasi tanpa izin internet dan hanya meminta izin kamera.",
      "Distribusi resmi saat ini melalui GitHub Releases APK (belum di Google Play Store).",
    ],
    installTitle: "Langkah Instalasi",
    qrTitle: "Scan dari HP Android",
    qrDescription:
      "Arahkan kamera HP Anda ke QR code ini untuk langsung membuka tautan unduhan APK resmi.",
  },
  contactPage: {
    channelsTitle: "Saluran Resmi",
    emailLabel: "Email Dukungan",
    issuesLabel: "Pelaporan Bug & Saran",
    issuesDescription:
      "Laporkan bug atau usulkan perbaikan langsung melalui GitHub Issues agar terdokumentasi terbuka.",
    supportTitle: "Dukung Pengembangan ScanSaku",
    supportDescription:
      "ScanSaku gratis dan semua fiturnya terbuka. Jika bermanfaat, Anda bisa memberi bintang di GitHub atau mendukung via Trakteer.",
    supportButtonLabel: "Traktir via Trakteer",
    formTitle: "Kirim Pesan atau Laporan",
    formNote:
      "Formulir ini tidak mengirim data ke server. Pesan dibuka sebagai draf email resmi atau isu GitHub.",
    quickFaqTitle: "Pertanyaan Cepat",
    formLabels: {
      name: "Nama",
      email: "Email Anda",
      category: "Topik",
      categories: {
        question: "Pertanyaan Umum",
        suggestion: "Saran Fitur",
        bug: "Laporan Bug",
      },
      subject: "Subjek",
      message: "Pesan",
      submitEmail: "Buka Draf Email Resmi",
      submitIssue: "Buat Laporan di GitHub Issues",
    },
  },
  privacyPage: {
    lastUpdatedLabel: "Diperbarui berdasarkan dokumentasi resmi",
    lastUpdatedDate: "2026-12-12",
    summaryCallout:
      "ScanSaku tidak memiliki izin internet. Semua proses pemindaian, pengeditan, dan penyimpanan dilakukan sepenuhnya di perangkat Anda.",
  },
  footer: {
    tagline:
      "Pemindai dokumen Android gratis, bebas iklan, tanpa akun, dan bekerja tanpa internet.",
    linksTitle: "Navigasi",
    officialTitle: "Sumber Resmi",
    copyright: "Copyright © 2026 ScanSaku | Lisensi PolyForm Noncommercial 1.0.0",
  },
  features: [
    {
      id: "scan",
      title: "Memindai",
      summary: "Deteksi tepi otomatis dengan tiga mode pemindaian.",
      items: [
        {
          id: "auto-edge",
          title: "Deteksi Tepi Otomatis & Geser Sudut",
          benefit:
            "Deteksi tepi kertas dan kartu (KTP, ATM, kartu mahasiswa) otomatis, dengan titik sudut yang bisa digeser.",
          screenshotId: "ss-4",
        },
        {
          id: "scan-modes",
          title: "Tiga Mode Pemindaian",
          benefit:
            "Mode Satu foto, Banyak foto, dan Depan belakang (dua sisi kartu dalam satu halaman A4).",
          screenshotId: "ss-3",
        },
        {
          id: "import-media",
          title: "Impor dari Galeri atau File PDF",
          benefit: "Impor foto dari galeri atau file PDF untuk dirapikan ulang.",
          screenshotId: "ss-9",
        },
      ],
    },
    {
      id: "edit",
      title: "Mengedit",
      summary: "Filter, rotasi, tanda tangan jari, dan penghapus.",
      items: [
        {
          id: "filters",
          title: "Filter Warna Dokumen",
          benefit:
            "Filter Asli, Cerah, Abu-abu, dan Hitam-Putih agar teks lebih tajam.",
          screenshotId: "ss-6",
        },
        {
          id: "rotate-flip",
          title: "Putar dan Balik",
          benefit: "Luruskan orientasi halaman miring atau terbalik dengan cepat.",
          screenshotId: "ss-5",
        },
        {
          id: "signature",
          title: "Tanda Tangan dengan Jari",
          benefit: "Tambah satu atau lebih tanda tangan jari di tiap halaman.",
          screenshotId: "ss-5",
        },
        {
          id: "eraser",
          title: "Penghapus Noda & Coretan",
          benefit: "Tutup coretan atau noda yang tidak diinginkan.",
          screenshotId: "ss-5",
        },
      ],
    },
    {
      id: "share",
      title: "Membagikan",
      summary: "Ekspor multi-format dengan kontrol ukuran dan watermark.",
      items: [
        {
          id: "export-formats",
          title: "Ekspor PDF, Word, JPG, atau PNG",
          benefit: "Pilih format keluaran beserta ukuran file (Kecil, Sedang, Asli).",
          screenshotId: "ss-8",
        },
        {
          id: "watermark",
          title: "Watermark Keamanan",
          benefit:
            "Tambahkan watermark (mis. \"Hanya untuk verifikasi\") pada salinan kartu penting.",
          screenshotId: "ss-8",
        },
        {
          id: "merge-docs",
          title: "Gabung Dokumen",
          benefit: "Susun banyak halaman dan gabungkan beberapa dokumen jadi satu.",
          screenshotId: "ss-7",
        },
      ],
    },
    {
      id: "organize",
      title: "Merapikan",
      summary: "Folder, pencarian cepat, mode gelap, dan dua bahasa.",
      items: [
        {
          id: "folders-search",
          title: "Folder & Pencarian",
          benefit: "Kelompokkan dokumen ke folder dan cari file dengan cepat.",
          screenshotId: "ss-9",
        },
        {
          id: "theme-mode",
          title: "Mode Terang dan Gelap",
          benefit: "Ikuti tema perangkat atau pilih mode terang/gelap sesuai kenyamanan.",
          screenshotId: "ss-2",
        },
        {
          id: "bilingual-app",
          title: "Bahasa Indonesia dan Inggris",
          benefit: "Ganti bahasa antarmuka Indonesia atau Inggris lewat Pengaturan.",
          screenshotId: "ss-10",
        },
      ],
    },
  ],
  screenshots: idScreenshots,
  releases: [],
  guides: [
    {
      stepNumber: 1,
      group: "install",
      title: "Unduh ScanSaku.apk",
      instruction:
        "Unduh ScanSaku.apk dari halaman Download (mengarah ke rilis resmi GitHub Arxy-Wins/ScanSaku).",
      tip: "Butuh Android 10+ dan perangkat 64-bit (arm64).",
    },
    {
      stepNumber: 2,
      group: "install",
      title: "Buka & Izinkan Pemasangan",
      instruction:
        "Buka file ScanSaku.apk di HP. Jika diminta, izinkan pemasangan dari sumber tersebut.",
      tip: null,
    },
    {
      stepNumber: 1,
      group: "usage",
      title: "Tekan Scan & Foto Dokumen",
      instruction: "Tekan Scan lalu foto kertas atau kartu.",
      tip: "Gunakan alas berwarna kontras dengan cahaya cukup agar tepi terdeteksi akurat.",
    },
    {
      stepNumber: 2,
      group: "usage",
      title: "Periksa Kotak Biru",
      instruction: "Cek kotak deteksi tepi biru dan geser titik sudutnya bila meleset.",
      tip: null,
    },
    {
      stepNumber: 3,
      group: "usage",
      title: "Edit Sesuai Kebutuhan",
      instruction:
        "Pilih filter, putar/balik, tanda tangani, atau hapus noda, lalu tekan Selesai.",
      tip: null,
    },
    {
      stepNumber: 4,
      group: "usage",
      title: "Bagikan atau Simpan ke Download",
      instruction:
        "Tekan Bagikan, pilih format (PDF, Word, JPG, PNG), ukuran, atau watermark, lalu kirim atau simpan ke Download.",
      tip: "Simpan dokumen penting ke Download agar aman jika aplikasi dihapus.",
    },
  ],
  faqs: [
    {
      id: "faq-internet",
      category: "privacy",
      question: "Apakah ScanSaku butuh koneksi internet?",
      answer: "Tidak. ScanSaku bekerja offline dan tidak meminta izin internet.",
    },
    {
      id: "faq-uninstall",
      category: "privacy",
      question: "Apa yang terjadi pada dokumen jika aplikasi dihapus?",
      answer:
        "Dokumen di ruang pribadi aplikasi ikut terhapus saat uninstall. Simpan yang penting ke Download.",
    },
    {
      id: "faq-requirements",
      category: "install",
      question: "Perangkat Android apa yang didukung?",
      answer: "Android 10 atau lebih baru pada HP 64-bit (arm64).",
    },
    {
      id: "faq-edge",
      category: "troubleshooting",
      question: "Bagaimana jika deteksi tepi kurang pas?",
      answer:
        "Gunakan alas yang kontras dan cahaya cukup, lalu geser titik sudut kotak biru di layar Periksa foto.",
    },
    {
      id: "faq-card",
      category: "usage",
      question: "Bagaimana cara memindai KTP atau kartu bolak-balik?",
      answer:
        "Pilih mode Depan belakang di kamera. Dua sisi kartu digabung ke satu halaman A4 dan bisa diberi watermark.",
    },
  ],
  privacySections: [
    {
      id: "permissions",
      title: "Izin Perangkat",
      points: [
        "Tidak meminta izin internet.",
        "Hanya meminta izin kamera untuk memotret dokumen.",
      ],
    },
    {
      id: "data-collection",
      title: "Data, Akun, & Pelacak",
      points: [
        "Tanpa pendaftaran atau login akun.",
        "Tanpa server, analitik/pelacak, dan iklan.",
        "Dokumen hanya keluar jika Anda sendiri menekan Bagikan.",
      ],
    },
    {
      id: "storage",
      title: "Penyimpanan Lokal",
      points: [
        "Pemindaian dan pengeditan diproses lokal di perangkat.",
        "Dokumen disimpan di ruang pribadi aplikasi dan ikut terhapus saat uninstall.",
        "Simpan ke Download untuk mencadangkan dokumen penting.",
      ],
    },
  ],
};
