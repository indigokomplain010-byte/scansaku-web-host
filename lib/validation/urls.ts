// Validasi allowlist URL resmi ScanSaku agar tidak ada tautan pihak ketiga tak terverifikasi

const OFFICIAL_REPO_PREFIX = "https://github.com/Arxy-Wins/ScanSaku";
const OFFICIAL_TRAKTEER_PREFIX =
  "https://trakteer.id/zqib81jggendbvumrcyu";
const OFFICIAL_SUPPORT_EMAIL = "scansaku.official@gmail.com";

export function isOfficialScanSakuUrl(rawUrl: string): boolean {
  const officialMailto = `mailto:${OFFICIAL_SUPPORT_EMAIL}`;
  if (rawUrl === officialMailto || rawUrl.startsWith(`${officialMailto}?`)) {
    return true;
  }

  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== "https:") {
      return false;
    }
    const normalized = `${parsed.origin}${parsed.pathname}`;
    return (
      normalized === OFFICIAL_REPO_PREFIX ||
      normalized.startsWith(`${OFFICIAL_REPO_PREFIX}/`) ||
      normalized === OFFICIAL_TRAKTEER_PREFIX ||
      normalized.startsWith(`${OFFICIAL_TRAKTEER_PREFIX}/`)
    );
  } catch {
    return false;
  }
}

export function isVerifiedScreenshotPath(src: string): boolean {
  return (
    src.startsWith("/images/screenshot/") &&
    !src.includes("..") &&
    /\.(jpg|jpeg|png|webp)$/i.test(src)
  );
}
