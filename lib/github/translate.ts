import type { Locale, ReleaseNote } from "@/lib/content/types";

const TRANSLATE_API_BASE =
  "https://translate.googleapis.com/translate_a/single";
const TRANSLATE_TIMEOUT_MS = 3000;
const TRANSLATE_REVALIDATE_SECONDS = 3600;

const INDONESIAN_MARKERS = new Set([
  "yang",
  "dan",
  "untuk",
  "dengan",
  "pada",
  "dari",
  "ke",
  "di",
  "tidak",
  "lebih",
  "baru",
  "fitur",
  "perbaikan",
  "peningkatan",
  "saat",
  "agar",
  "atau",
  "halaman",
  "dukungan",
  "ukuran",
]);

const ENGLISH_MARKERS = new Set([
  "the",
  "and",
  "for",
  "with",
  "from",
  "to",
  "in",
  "not",
  "more",
  "new",
  "feature",
  "features",
  "fixed",
  "fix",
  "added",
  "improved",
  "when",
  "support",
  "size",
  "page",
]);

// Deteksi ringan apakah teks sudah dominan menggunakan bahasa target
export function isLikelyTargetLanguage(text: string, target: Locale): boolean {
  const words = text.toLowerCase().match(/[a-z]+/g);
  if (!words || words.length === 0) {
    return true;
  }

  let idScore = 0;
  let enScore = 0;

  for (const word of words) {
    if (INDONESIAN_MARKERS.has(word)) {
      idScore += 1;
    }
    if (ENGLISH_MARKERS.has(word)) {
      enScore += 1;
    }
  }

  if (target === "id") {
    return idScore >= enScore;
  }
  return enScore > idScore;
}

// Ekstrak teks hasil terjemahan dari payload array Google Translate GTX
function parseTranslateResponse(payload: unknown): string | null {
  if (!Array.isArray(payload) || !Array.isArray(payload[0])) {
    return null;
  }

  const segments: string[] = [];
  for (const part of payload[0]) {
    if (Array.isArray(part) && typeof part[0] === "string") {
      segments.push(part[0]);
    }
  }

  const joined = segments.join("");
  return joined.trim() ? joined : null;
}

// Terjemahkan sekumpulan baris teks sekaligus di server dengan fallback aman
async function translateBatch(
  texts: string[],
  targetLocale: Locale
): Promise<string[]> {
  if (texts.length === 0) {
    return texts;
  }

  const combinedInput = texts.join("\n");
  if (isLikelyTargetLanguage(combinedInput, targetLocale)) {
    return texts;
  }

  try {
    const url = new URL(TRANSLATE_API_BASE);
    url.searchParams.set("client", "gtx");
    url.searchParams.set("sl", "auto");
    url.searchParams.set("tl", targetLocale);
    url.searchParams.set("dt", "t");
    url.searchParams.set("q", combinedInput);

    const response = await fetch(url.toString(), {
      headers: {
        "User-Agent": "scansaku-web",
      },
      signal: AbortSignal.timeout(TRANSLATE_TIMEOUT_MS),
      next: { revalidate: TRANSLATE_REVALIDATE_SECONDS },
    });

    if (!response.ok) {
      return texts;
    }

    const payload: unknown = await response.json();
    const translatedText = parseTranslateResponse(payload);
    if (!translatedText) {
      return texts;
    }

    const translatedLines = translatedText
      .split(/\r?\n/)
      .map((line) => line.trim());

    if (translatedLines.length !== texts.length) {
      return texts;
    }

    return translatedLines.map((line, idx) => line || texts[idx]);
  } catch {
    return texts;
  }
}

// Terjemahkan satu catatan rilis ke bahasa target jika diperlukan
export async function translateReleaseNote(
  release: ReleaseNote,
  targetLocale: Locale
): Promise<ReleaseNote> {
  const fields: string[] = [];
  const hasSummary = release.summary.trim().length > 0;

  if (hasSummary) {
    fields.push(release.summary);
  }
  fields.push(...release.added, ...release.fixed, ...release.improved);

  if (fields.length === 0) {
    return release;
  }

  const translated = await translateBatch(fields, targetLocale);
  let cursor = 0;

  const summary = hasSummary ? translated[cursor++] : release.summary;
  const added = translated.slice(cursor, cursor + release.added.length);
  cursor += release.added.length;
  const fixed = translated.slice(cursor, cursor + release.fixed.length);
  cursor += release.fixed.length;
  const improved = translated.slice(cursor, cursor + release.improved.length);

  return {
    ...release,
    summary,
    added,
    fixed,
    improved,
  };
}
