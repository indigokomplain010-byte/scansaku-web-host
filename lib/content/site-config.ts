// Konstanta resmi ScanSaku yang terverifikasi dari docs/README-ScanSaku.md & aset aplikasi

export const SUPPORTED_LOCALES = ["id", "en"] as const;
export const DEFAULT_LOCALE = "id" as const;

export const OFFICIAL_SITE_CONFIG = {
  appName: "ScanSaku" as const,
  iconPath: "/images/scansaku-logo.svg",
  minAndroidVersion: "Android 10+",
  architecture: "64-bit (arm64)",
  techStack: ["Kotlin", "Jetpack Compose"],
  licenseName: "PolyForm Noncommercial 1.0.0",
  repoUrl: "https://github.com/Arxy-Wins/ScanSaku",
  releasesUrl: "https://github.com/Arxy-Wins/ScanSaku/releases",
  latestApkUrl:
    "https://github.com/Arxy-Wins/ScanSaku/releases/latest/download/ScanSaku.apk",
  issuesUrl: "https://github.com/Arxy-Wins/ScanSaku/issues",
  newIssueUrl: "https://github.com/Arxy-Wins/ScanSaku/issues/new",
  supportEmail: "scansaku.official@gmail.com",
  donationUrl: "https://trakteer.id/zqib81jggendbvumrcyu/tip?open=true",
  // Versi 1.0 terverifikasi dari tampilan Pengaturan aplikasi (ss-10.webp)
  latestVersion: "1.0",
  // Ukuran APK belum tercantum di README resmi -> tetap null (jujur, tidak dikarang)
  apkSizeLabel: null,
} as const;
