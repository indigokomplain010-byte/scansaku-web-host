import { OFFICIAL_SITE_CONFIG } from "@/lib/content/site-config";
import type { Locale, ReleaseNote } from "@/lib/content/types";
import { translateReleaseNote } from "@/lib/github/translate";
import { isOfficialScanSakuUrl } from "@/lib/validation/urls";

const GITHUB_RELEASES_API_URL =
  "https://api.github.com/repos/Arxy-Wins/ScanSaku/releases?per_page=20";
const FETCH_TIMEOUT_MS = 5000;

export const RELEASES_REVALIDATE_SECONDS = 3600;

interface GitHubReleaseAsset {
  name?: unknown;
  size?: unknown;
}

interface GitHubReleaseItem {
  tag_name?: unknown;
  name?: unknown;
  body?: unknown;
  html_url?: unknown;
  published_at?: unknown;
  created_at?: unknown;
  draft?: unknown;
  prerelease?: unknown;
  assets?: unknown;
}

type SectionKey = "added" | "fixed" | "improved";

const SECTION_HEADING_MAP: Record<SectionKey, readonly string[]> = {
  added: [
    "added",
    "new",
    "new features",
    "features",
    "ditambahkan",
    "fitur baru",
    "penambahan",
  ],
  fixed: ["fixed", "fix", "fixes", "bug fixes", "bugfixes", "diperbaiki", "perbaikan", "perbaikan bug"],
  improved: [
    "improved",
    "improvement",
    "improvements",
    "changed",
    "changes",
    "enhancements",
    "updated",
    "ditingkatkan",
    "peningkatan",
    "diubah",
    "perubahan",
  ],
};

// Bersihkan sintaks Markdown inline agar aman dirender sebagai teks biasa
function stripInlineMarkdown(text: string): string {
  return text
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/__([^_]+)__/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/_([^_]+)_/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

// Deteksi apakah baris merupakan heading kategori rilis (Added / Fixed / Improved)
function detectSectionHeading(line: string): SectionKey | null {
  const cleaned = line
    .replace(/^#{1,6}\s*/, "")
    .replace(/^\*\*|\*\*$/g, "")
    .replace(/:$/, "")
    .trim()
    .toLowerCase();

  for (const [key, aliases] of Object.entries(SECTION_HEADING_MAP) as Array<
    [SectionKey, readonly string[]]
  >) {
    if (aliases.includes(cleaned)) {
      return key;
    }
  }
  return null;
}

// Format ukuran file APK dari byte ke KB atau MB
export function formatApkSize(bytes: number): string | null {
  if (!Number.isFinite(bytes) || bytes <= 0) {
    return null;
  }
  const megabytes = bytes / (1024 * 1024);
  if (megabytes >= 1) {
    return `APK ${megabytes.toFixed(1)} MB`;
  }
  const kilobytes = Math.max(1, Math.round(bytes / 1024));
  return `APK ${kilobytes} KB`;
}

const LOCALE_HEADING_ALIASES: Record<Locale, readonly string[]> = {
  id: ["id", "bahasa indonesia", "indonesian", "indonesia"],
  en: ["en", "english", "inggris"],
};

// Ekstrak blok bahasa khusus jika body rilis menyediakan versi ID dan EN secara eksplisit
export function extractLocaleBlock(
  rawBody: string,
  locale: Locale
): { body: string; matchedLocaleBlock: boolean } {
  const commentPattern = new RegExp(
    `<!--\\s*lang:${locale}\\s*-->([\\s\\S]*?)(?=<!--\\s*/?lang:(?:id|en)\\s*-->|$)`,
    "i"
  );
  const commentMatch = commentPattern.exec(rawBody);
  if (commentMatch && commentMatch[1].trim()) {
    return { body: commentMatch[1].trim(), matchedLocaleBlock: true };
  }

  const lines = rawBody.split(/\r?\n/);
  const targetAliases = LOCALE_HEADING_ALIASES[locale];
  const allAliases = [
    ...LOCALE_HEADING_ALIASES.id,
    ...LOCALE_HEADING_ALIASES.en,
  ];

  let collecting = false;
  const collected: string[] = [];

  for (const line of lines) {
    const headingMatch = /^(#{1,3})\s+(.+?)\s*$/.exec(line.trim());
    if (headingMatch) {
      const headingText = headingMatch[2].replace(/:$/, "").trim().toLowerCase();
      if (allAliases.includes(headingText)) {
        if (targetAliases.includes(headingText)) {
          collecting = true;
          continue;
        }
        if (collecting) {
          break;
        }
      }
    }

    if (collecting) {
      collected.push(line);
    }
  }

  if (collected.length > 0 && collected.join("\n").trim()) {
    return { body: collected.join("\n").trim(), matchedLocaleBlock: true };
  }

  return { body: rawBody, matchedLocaleBlock: false };
}

// Ambil tanggal format YYYY-MM-DD dari timestamp ISO GitHub
function formatReleaseDate(isoTimestamp: string): string {
  const match = /^\d{4}-\d{2}-\d{2}/.exec(isoTimestamp.trim());
  return match ? match[0] : isoTimestamp.slice(0, 10);
}

// Parse body Markdown GitHub Releases menjadi ringkasan dan section terstruktur
export function parseReleaseBody(
  rawBody: string | null | undefined,
  fallbackSummary = ""
): Pick<ReleaseNote, "summary" | "added" | "fixed" | "improved"> {
  if (!rawBody || !rawBody.trim()) {
    return {
      summary: stripInlineMarkdown(fallbackSummary),
      added: [],
      fixed: [],
      improved: [],
    };
  }

  // Hilangkan komentar HTML Markdown sebelum parsing per baris
  const normalizedBody = rawBody.replace(/<!--[\s\S]*?-->/g, "");
  const lines = normalizedBody.split(/\r?\n/);

  const summaryLines: string[] = [];
  const added: string[] = [];
  const fixed: string[] = [];
  const improved: string[] = [];
  const uncategorizedBullets: string[] = [];

  let activeSection: SectionKey | null = null;
  let hasSeenSection = false;

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (!trimmed) {
      continue;
    }

    const detectedSection = detectSectionHeading(trimmed);
    if (detectedSection) {
      activeSection = detectedSection;
      hasSeenSection = true;
      continue;
    }

    // Abaikan heading lain yang bukan bagian dari 3 kategori utama
    if (/^#{1,6}\s+/.test(trimmed)) {
      activeSection = null;
      continue;
    }

    const bulletMatch = /^(?:[-*+]|\d+\.)\s+(.+)$/.exec(trimmed);
    if (bulletMatch) {
      const itemText = stripInlineMarkdown(bulletMatch[1]);
      if (!itemText) {
        continue;
      }

      if (activeSection === "added") {
        added.push(itemText);
      } else if (activeSection === "fixed") {
        fixed.push(itemText);
      } else if (activeSection === "improved") {
        improved.push(itemText);
      } else {
        uncategorizedBullets.push(itemText);
      }
      continue;
    }

    if (!hasSeenSection) {
      const plainLine = stripInlineMarkdown(trimmed);
      if (plainLine) {
        summaryLines.push(plainLine);
      }
    }
  }

  const summary =
    summaryLines.join(" ").trim() || stripInlineMarkdown(fallbackSummary);

  // Jika ada bullet tanpa heading kategori, masukkan ke improved sebagai fallback aman
  if (
    uncategorizedBullets.length > 0 &&
    added.length === 0 &&
    fixed.length === 0 &&
    improved.length === 0
  ) {
    improved.push(...uncategorizedBullets);
  }

  return { summary, added, fixed, improved };
}

interface MappedReleaseEntry {
  release: ReleaseNote;
  matchedLocaleBlock: boolean;
}

// Konversi array respons GitHub API sekaligus mencatat status blok dwibahasa
function mapGitHubReleasesWithLocaleMeta(
  payload: unknown,
  locale: Locale = "id"
): MappedReleaseEntry[] {
  if (!Array.isArray(payload)) {
    return [];
  }

  const entries: MappedReleaseEntry[] = [];

  for (const entry of payload) {
    if (!entry || typeof entry !== "object") {
      continue;
    }
    const item = entry as GitHubReleaseItem;
    if (item.draft === true) {
      continue;
    }

    const tagName =
      typeof item.tag_name === "string" ? item.tag_name.trim() : "";
    if (!tagName) {
      continue;
    }

    const releaseTitle =
      typeof item.name === "string" && item.name.trim() !== tagName
        ? item.name.trim()
        : "";

    const rawDate =
      typeof item.published_at === "string"
        ? item.published_at
        : typeof item.created_at === "string"
          ? item.created_at
          : "";
    const releaseDate = rawDate ? formatReleaseDate(rawDate) : "";

    const rawUrl = typeof item.html_url === "string" ? item.html_url.trim() : "";
    const releaseUrl = isOfficialScanSakuUrl(rawUrl)
      ? rawUrl
      : OFFICIAL_SITE_CONFIG.releasesUrl;

    let apkSizeLabel: string | null = null;
    if (Array.isArray(item.assets)) {
      const apkAsset = item.assets.find((asset): asset is GitHubReleaseAsset => {
        if (!asset || typeof asset !== "object") {
          return false;
        }
        const name = (asset as GitHubReleaseAsset).name;
        return typeof name === "string" && name.toLowerCase().endsWith(".apk");
      });

      if (apkAsset && typeof apkAsset.size === "number") {
        apkSizeLabel = formatApkSize(apkAsset.size);
      }
    }

    const rawBody = typeof item.body === "string" ? item.body : "";
    const extracted = rawBody
      ? extractLocaleBlock(rawBody, locale)
      : { body: "", matchedLocaleBlock: false };

    const parsedBody = parseReleaseBody(extracted.body, releaseTitle);

    const versionLabel =
      item.prerelease === true ? `${tagName} (Pre-release)` : tagName;

    entries.push({
      release: {
        version: versionLabel,
        releaseDate,
        summary: parsedBody.summary,
        added: parsedBody.added,
        fixed: parsedBody.fixed,
        improved: parsedBody.improved,
        releaseUrl,
        apkSizeLabel,
      },
      matchedLocaleBlock: extracted.matchedLocaleBlock,
    });
  }

  return entries;
}

// Konversi array respons GitHub API menjadi daftar ReleaseNote tervalidasi
export function mapGitHubReleases(
  payload: unknown,
  locale: Locale = "id"
): ReleaseNote[] {
  return mapGitHubReleasesWithLocaleMeta(payload, locale).map(
    (entry) => entry.release
  );
}

// Ambil ringkasan versi & ukuran APK rilis terbaru tanpa proses terjemahan body
export async function fetchLatestReleaseInfo(): Promise<{
  version: string | null;
  apkSize: string | null;
}> {
  try {
    const headers: Record<string, string> = {
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "scansaku-web",
    };

    const token = process.env.GITHUB_TOKEN?.trim();
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(GITHUB_RELEASES_API_URL, {
      headers,
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      next: { revalidate: RELEASES_REVALIDATE_SECONDS },
    });

    if (!response.ok) {
      return { version: null, apkSize: null };
    }

    const payload: unknown = await response.json();
    const releases = mapGitHubReleases(payload, "id");
    const latestStable =
      releases.find((release) => !release.version.includes("(Pre-release)")) ??
      releases[0];

    if (!latestStable) {
      return { version: null, apkSize: null };
    }

    const cleanVersion = latestStable.version.replace(/\s*\(Pre-release\)$/i, "").trim();
    const formattedVersion = /^v/i.test(cleanVersion)
      ? cleanVersion
      : `v${cleanVersion}`;

    return {
      version: formattedVersion,
      apkSize: latestStable.apkSizeLabel?.replace(/^APK\s+/i, "") ?? null,
    };
  } catch {
    return { version: null, apkSize: null };
  }
}

// Ambil daftar rilis resmi ScanSaku dari GitHub API dengan cache ISR dan terjemahan ringan
export async function fetchGitHubReleases(
  locale: Locale = "id"
): Promise<ReleaseNote[]> {
  try {
    const headers: Record<string, string> = {
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "scansaku-web",
    };

    const token = process.env.GITHUB_TOKEN?.trim();
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(GITHUB_RELEASES_API_URL, {
      headers,
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      next: { revalidate: RELEASES_REVALIDATE_SECONDS },
    });

    if (!response.ok) {
      console.warn(
        `[github-releases] Gagal mengambil rilis GitHub: HTTP ${response.status}`
      );
      return [];
    }

    const payload: unknown = await response.json();
    const mapped = mapGitHubReleasesWithLocaleMeta(payload, locale);

    return Promise.all(
      mapped.map((entry) =>
        entry.matchedLocaleBlock
          ? Promise.resolve(entry.release)
          : translateReleaseNote(entry.release, locale)
      )
    );
  } catch (error) {
    console.warn(
      "[github-releases] Error saat mengambil rilis GitHub:",
      error instanceof Error ? error.message : String(error)
    );
    return [];
  }
}
