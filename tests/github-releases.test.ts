import { describe, expect, it, rs } from "@rstest/core";
import { OFFICIAL_SITE_CONFIG } from "@/lib/content/site-config";
import {
  extractLocaleBlock,
  fetchGitHubReleases,
  fetchLatestReleaseInfo,
  formatApkSize,
  mapGitHubReleases,
  parseReleaseBody,
} from "@/lib/github/releases";
import {
  isLikelyTargetLanguage,
  translateReleaseNote,
} from "@/lib/github/translate";

describe("GitHub releases parser & fetcher", () => {
  it("parses structured English and Indonesian release sections cleanly", () => {
    const body = [
      "Pembaruan stabil untuk **ScanSaku** dengan deteksi tepi lebih cepat.",
      "",
      "## Added",
      "- Mode batch scan dengan `multi-page` PDF",
      "- Dukungan [panduan resmi](https://github.com/Arxy-Wins/ScanSaku)",
      "",
      "## Fixed",
      "- Perbaikan crash saat rotasi gambar",
      "",
      "## Peningkatan",
      "1. Kompresi JPEG lebih hemat ukuran",
    ].join("\n");

    const parsed = parseReleaseBody(body);

    expect(parsed.summary).toBe(
      "Pembaruan stabil untuk ScanSaku dengan deteksi tepi lebih cepat."
    );
    expect(parsed.added).toEqual([
      "Mode batch scan dengan multi-page PDF",
      "Dukungan panduan resmi",
    ]);
    expect(parsed.fixed).toEqual(["Perbaikan crash saat rotasi gambar"]);
    expect(parsed.improved).toEqual(["Kompresi JPEG lebih hemat ukuran"]);
  });

  it("handles uncategorized bullet points and empty body safely", () => {
    const uncategorized = parseReleaseBody("- Pembaruan stabilitas kamera");
    expect(uncategorized.summary).toBe("");
    expect(uncategorized.added).toEqual([]);
    expect(uncategorized.fixed).toEqual([]);
    expect(uncategorized.improved).toEqual(["Pembaruan stabilitas kamera"]);

    const empty = parseReleaseBody(null, "Rilis perdana ScanSaku");
    expect(empty.summary).toBe("Rilis perdana ScanSaku");
    expect(empty.added).toEqual([]);
    expect(empty.fixed).toEqual([]);
    expect(empty.improved).toEqual([]);
  });

  it("formats APK asset sizes in KB and MB and rejects invalid values", () => {
    expect(formatApkSize(15_204_352)).toBe("APK 14.5 MB");
    expect(formatApkSize(524_288)).toBe("APK 512 KB");
    expect(formatApkSize(0)).toBeNull();
    expect(formatApkSize(-100)).toBeNull();
  });

  it("maps valid GitHub releases, filters drafts, and validates official URLs", () => {
    const releases = mapGitHubReleases([
      {
        tag_name: "v1.2.0",
        name: "ScanSaku v1.2.0",
        body: "## Added\n- Watermark PDF",
        html_url: "https://github.com/Arxy-Wins/ScanSaku/releases/tag/v1.2.0",
        published_at: "2026-12-10T09:30:00Z",
        draft: false,
        prerelease: false,
        assets: [{ name: "ScanSaku.apk", size: 12_582_912 }],
      },
      {
        tag_name: "v1.3.0-rc1",
        name: "Draft",
        body: "## Added\n- Belum rilis",
        html_url: "https://github.com/Arxy-Wins/ScanSaku/releases/tag/v1.3.0-rc1",
        published_at: "2026-12-12T00:00:00Z",
        draft: true,
        prerelease: true,
        assets: [],
      },
      {
        tag_name: "v1.1.0",
        name: "Legacy",
        body: "",
        html_url: "https://evil.example.com/phishing",
        published_at: "2026-11-01T10:00:00Z",
        draft: false,
        prerelease: true,
        assets: [{ name: "notes.txt", size: 1024 }],
      },
    ]);

    expect(releases.length).toBe(2);
    expect(releases[0]).toEqual({
      version: "v1.2.0",
      releaseDate: "2026-12-10",
      summary: "ScanSaku v1.2.0",
      added: ["Watermark PDF"],
      fixed: [],
      improved: [],
      releaseUrl: "https://github.com/Arxy-Wins/ScanSaku/releases/tag/v1.2.0",
      apkSizeLabel: "APK 12.0 MB",
    });

    expect(releases[1].version).toBe("v1.1.0 (Pre-release)");
    expect(releases[1].releaseUrl).toBe(OFFICIAL_SITE_CONFIG.releasesUrl);
    expect(releases[1].apkSizeLabel).toBeNull();
  });

  it("returns empty array when GitHub API fails or returns non-array payload", async () => {
    expect(mapGitHubReleases({ message: "Not Found" })).toEqual([]);

    const originalFetch = globalThis.fetch;
    const warnSpy = rs.spyOn(console, "warn").mockImplementation(() => {});
    globalThis.fetch = (async () =>
      new Response(JSON.stringify({ message: "API rate limit exceeded" }), {
        status: 403,
      })) as typeof fetch;

    try {
      const result = await fetchGitHubReleases();
      expect(result).toEqual([]);
      expect(warnSpy).toHaveBeenCalledTimes(1);
    } finally {
      globalThis.fetch = originalFetch;
      warnSpy.mockRestore();
    }
  });

  it("extracts explicit bilingual blocks for id and en locales", () => {
    const commentBilingualBody = [
      "<!-- lang:id -->",
      "Ringkasan versi baru.",
      "## Fitur Baru",
      "- Mode gelap otomatis",
      "<!-- lang:en -->",
      "New version summary.",
      "## Added",
      "- Automatic dark mode",
    ].join("\n");

    const idBlock = extractLocaleBlock(commentBilingualBody, "id");
    expect(idBlock.matchedLocaleBlock).toBe(true);
    expect(parseReleaseBody(idBlock.body).added).toEqual(["Mode gelap otomatis"]);

    const enBlock = extractLocaleBlock(commentBilingualBody, "en");
    expect(enBlock.matchedLocaleBlock).toBe(true);
    expect(parseReleaseBody(enBlock.body).added).toEqual(["Automatic dark mode"]);

    const headingBilingualBody = [
      "## Bahasa Indonesia",
      "### Diperbaiki",
      "- Masalah rotasi kamera",
      "",
      "## English",
      "### Fixed",
      "- Camera rotation issue",
    ].join("\n");

    const headingEn = extractLocaleBlock(headingBilingualBody, "en");
    expect(headingEn.matchedLocaleBlock).toBe(true);
    expect(parseReleaseBody(headingEn.body).fixed).toEqual(["Camera rotation issue"]);
  });

  it("translates single-language release notes and falls back safely on error", async () => {
    expect(
      isLikelyTargetLanguage("Perbaikan untuk kamera dan ukuran file", "id")
    ).toBe(true);
    expect(
      isLikelyTargetLanguage("Perbaikan untuk kamera dan ukuran file", "en")
    ).toBe(false);

    const sampleRelease = {
      version: "v1.2.0",
      releaseDate: "2026-12-10",
      summary: "Pembaruan untuk stabilitas kamera.",
      added: ["Fitur baru ekspor PDF"],
      fixed: [],
      improved: [],
      releaseUrl: OFFICIAL_SITE_CONFIG.releasesUrl,
      apkSizeLabel: "APK 12.0 MB",
    };

    const originalFetch = globalThis.fetch;
    let fetchCalled = false;

    globalThis.fetch = (async () => {
      fetchCalled = true;
      return new Response(
        JSON.stringify([
          [
            ["Camera stability update.\n", "Pembaruan untuk stabilitas kamera.\n"],
            ["New PDF export feature", "Fitur baru ekspor PDF"],
          ],
          null,
          "id",
        ]),
        { status: 200 }
      );
    }) as typeof fetch;

    try {
      // Tidak perlu memanggil API translate jika teks sudah berbahasa Indonesia
      const sameLocale = await translateReleaseNote(sampleRelease, "id");
      expect(fetchCalled).toBe(false);
      expect(sameLocale.summary).toBe("Pembaruan untuk stabilitas kamera.");

      // Terjemahkan ke bahasa Inggris saat locale = en
      const translatedEn = await translateReleaseNote(sampleRelease, "en");
      expect(fetchCalled).toBe(true);
      expect(translatedEn.summary).toBe("Camera stability update.");
      expect(translatedEn.added).toEqual(["New PDF export feature"]);

      // Fallback ke teks asli jika API gagal
      globalThis.fetch = (async () =>
        new Response("Server Error", { status: 500 })) as typeof fetch;
      const fallbackResult = await translateReleaseNote(sampleRelease, "en");
      expect(fallbackResult).toEqual(sampleRelease);
    } finally {
      globalThis.fetch = originalFetch;
    }
  });

  it("fetches latest stable release summary and handles errors safely", async () => {
    const originalFetch = globalThis.fetch;
    globalThis.fetch = (async () =>
      new Response(
        JSON.stringify([
          {
            tag_name: "2.0.0-beta",
            prerelease: true,
            draft: false,
            published_at: "2026-12-12T00:00:00Z",
            assets: [{ name: "ScanSaku.apk", size: 10_485_760 }],
          },
          {
            tag_name: "1.4.0",
            prerelease: false,
            draft: false,
            published_at: "2026-12-10T00:00:00Z",
            assets: [{ name: "ScanSaku.apk", size: 12_582_912 }],
          },
        ]),
        { status: 200 }
      )) as typeof fetch;

    try {
      const info = await fetchLatestReleaseInfo();
      expect(info).toEqual({
        version: "v1.4.0",
        apkSize: "12.0 MB",
      });

      globalThis.fetch = (async () =>
        new Response("Rate limit", { status: 403 })) as typeof fetch;
      const emptyInfo = await fetchLatestReleaseInfo();
      expect(emptyInfo).toEqual({ version: null, apkSize: null });

      // Jika hanya ada pre-release tanpa rilis stabil, tetap ambil rilis teratas
      globalThis.fetch = (async () =>
        new Response(
          JSON.stringify([
            {
              tag_name: "v2.0.0-beta",
              prerelease: true,
              draft: false,
              published_at: "2026-12-12T00:00:00Z",
              assets: [{ name: "changelog.txt", size: 2048 }],
            },
          ]),
          { status: 200 }
        )) as typeof fetch;

      const preReleaseOnly = await fetchLatestReleaseInfo();
      expect(preReleaseOnly).toEqual({
        version: "v2.0.0-beta",
        apkSize: null,
      });

      // Jika fetch melempar error jaringan, fallback aman ke null
      globalThis.fetch = (async () => {
        throw new Error("Connection reset");
      }) as typeof fetch;
      expect(await fetchLatestReleaseInfo()).toEqual({
        version: null,
        apkSize: null,
      });
    } finally {
      globalThis.fetch = originalFetch;
    }
  });

  it("handles translation line-count mismatch, network errors, and neutral inputs", async () => {
    expect(isLikelyTargetLanguage("1.2.0 / 2026-12-13", "id")).toBe(true);
    expect(isLikelyTargetLanguage("1.2.0 / 2026-12-13", "en")).toBe(true);
    expect(isLikelyTargetLanguage("Fixed bug for camera rotation", "en")).toBe(
      true
    );

    const release = {
      version: "v1.3.0",
      releaseDate: "2026-12-11",
      summary: "Pembaruan untuk kualitas hasil scan.",
      added: ["Fitur baru crop otomatis"],
      fixed: [],
      improved: [],
      releaseUrl: OFFICIAL_SITE_CONFIG.releasesUrl,
      apkSizeLabel: "APK 11.0 MB",
    };

    const originalFetch = globalThis.fetch;
    try {
      // Jumlah baris balikan tidak cocok -> fallback ke teks asli
      globalThis.fetch = (async () =>
        new Response(
          JSON.stringify([[["Single line mismatch"]], null, "id"]),
          { status: 200 }
        )) as typeof fetch;

      expect(await translateReleaseNote(release, "en")).toEqual(release);

      // Timeout / network exception -> fallback ke teks asli
      globalThis.fetch = (async () => {
        throw new Error("Timeout");
      }) as typeof fetch;

      expect(await translateReleaseNote(release, "en")).toEqual(release);
    } finally {
      globalThis.fetch = originalFetch;
    }
  });
});
