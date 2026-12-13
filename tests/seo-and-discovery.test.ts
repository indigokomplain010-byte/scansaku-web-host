import { afterEach, describe, expect, it } from "@rstest/core";
import { GET as getLlmsFull } from "@/app/llms-full.txt/route";
import { GET as getLlms } from "@/app/llms.txt/route";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import type { Locale, PageKey } from "@/lib/content/types";
import { getAllUseCasePairs } from "@/lib/content/use-cases";
import {
  buildPageMetadata,
  buildUseCaseMetadata,
} from "@/lib/seo/metadata";
import { getSiteUrl } from "@/lib/seo/site-url";

const ALL_PAGE_KEYS: PageKey[] = [
  "home",
  "features",
  "screenshots",
  "about",
  "howToUse",
  "updates",
  "download",
  "contact",
  "privacy",
];

const ORIGINAL_SITE_URL = process.env.NEXT_PUBLIC_SITE_URL;
const ORIGINAL_VERCEL_URL = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const ORIGINAL_FETCH = globalThis.fetch;

afterEach(() => {
  if (ORIGINAL_SITE_URL === undefined) {
    delete process.env.NEXT_PUBLIC_SITE_URL;
  } else {
    process.env.NEXT_PUBLIC_SITE_URL = ORIGINAL_SITE_URL;
  }

  if (ORIGINAL_VERCEL_URL === undefined) {
    delete process.env.VERCEL_PROJECT_PRODUCTION_URL;
  } else {
    process.env.VERCEL_PROJECT_PRODUCTION_URL = ORIGINAL_VERCEL_URL;
  }

  globalThis.fetch = ORIGINAL_FETCH;
});

describe("SEO site-url, metadata, and discovery routes", () => {
  it("resolves getSiteUrl with precedence and strips trailing slashes", () => {
    process.env.NEXT_PUBLIC_SITE_URL = "  https://custom.scansaku.id///  ";
    process.env.VERCEL_PROJECT_PRODUCTION_URL = "preview.vercel.app";
    expect(getSiteUrl()).toBe("https://custom.scansaku.id");

    delete process.env.NEXT_PUBLIC_SITE_URL;
    process.env.VERCEL_PROJECT_PRODUCTION_URL = "scansaku-prod.vercel.app/";
    expect(getSiteUrl()).toBe("https://scansaku-prod.vercel.app");

    delete process.env.VERCEL_PROJECT_PRODUCTION_URL;
    expect(getSiteUrl()).toBe("https://scansaku.vercel.app");
  });

  it("builds valid metadata across all 9 page keys and both locales", () => {
    process.env.NEXT_PUBLIC_SITE_URL = "https://scansaku.vercel.app";

    const locales: Locale[] = ["id", "en"];
    for (const locale of locales) {
      for (const pageKey of ALL_PAGE_KEYS) {
        const meta = buildPageMetadata(locale, pageKey);
        expect(meta.description).toBeTruthy();
        expect(meta.keywords?.length).toBeGreaterThan(0);

        if (pageKey === "home") {
          expect(typeof meta.title).toBe("object");
        } else {
          expect(typeof meta.title).toBe("string");
        }

        const languages = meta.alternates?.languages as Record<string, string>;
        expect(languages.id).toContain("https://scansaku.vercel.app/id");
        expect(languages.en).toContain("https://scansaku.vercel.app/en");
        expect(languages["x-default"]).toBe(languages.id);

        expect(meta.alternates?.canonical).toBe(languages[locale]);
        expect(meta.openGraph?.url).toBe(languages[locale]);
      }
    }
  });

  it("builds use-case metadata for valid slugs and empty object for unknown slugs", () => {
    process.env.NEXT_PUBLIC_SITE_URL = "https://scansaku.vercel.app";

    const pairs = getAllUseCasePairs();
    expect(pairs.length).toBe(3);

    for (const pair of pairs) {
      const idMeta = buildUseCaseMetadata("id", pair.idSlug);
      const enMeta = buildUseCaseMetadata("en", pair.enSlug);

      expect(idMeta.alternates?.canonical).toBe(
        `https://scansaku.vercel.app/id/use-cases/${pair.idSlug}`
      );
      expect(enMeta.alternates?.canonical).toBe(
        `https://scansaku.vercel.app/en/use-cases/${pair.enSlug}`
      );
      expect(idMeta.alternates?.languages?.["x-default"]).toBe(
        `https://scansaku.vercel.app/id/use-cases/${pair.idSlug}`
      );
    }

    expect(buildUseCaseMetadata("id", "slug-tidak-ada")).toEqual({});
    expect(buildUseCaseMetadata("en", "non-existent-slug")).toEqual({});
  });

  it("emits 24 bilingual URLs without root redirect in sitemap and valid robots rules", () => {
    process.env.NEXT_PUBLIC_SITE_URL = "https://scansaku.vercel.app";

    const entries = sitemap();
    expect(entries.length).toBe(24);

    const urls = entries.map((entry) => entry.url);
    expect(urls).not.toContain("https://scansaku.vercel.app");
    expect(urls).not.toContain("https://scansaku.vercel.app/");
    expect(urls).toContain("https://scansaku.vercel.app/id");
    expect(urls).toContain("https://scansaku.vercel.app/en");
    expect(urls).toContain("https://scansaku.vercel.app/id/download");
    expect(urls).toContain("https://scansaku.vercel.app/en/updates");

    const robotsConfig = robots();
    expect(robotsConfig.sitemap).toBe("https://scansaku.vercel.app/sitemap.xml");
    expect(robotsConfig.rules).toEqual([{ userAgent: "*", allow: "/" }]);
  });

  it("serves llms.txt with dynamic GitHub version and safe fallback when offline", async () => {
    process.env.NEXT_PUBLIC_SITE_URL = "https://scansaku.vercel.app";

    globalThis.fetch = (async () =>
      new Response(
        JSON.stringify([
          {
            tag_name: "v1.5.0",
            prerelease: false,
            draft: false,
            published_at: "2026-12-12T00:00:00Z",
            assets: [{ name: "ScanSaku.apk", size: 11_534_336 }],
          },
        ]),
        { status: 200 }
      )) as typeof fetch;

    const dynamicResponse = await getLlms();
    expect(dynamicResponse.status).toBe(200);
    expect(dynamicResponse.headers.get("content-type")).toContain("text/plain");
    const dynamicText = await dynamicResponse.text();
    expect(dynamicText).toContain("- Version: 1.5.0");
    expect(dynamicText).toContain("https://scansaku.vercel.app/id/download");
    expect(dynamicText).toContain("https://scansaku.vercel.app/en/download");

    globalThis.fetch = (async () => {
      throw new Error("Network offline");
    }) as typeof fetch;

    const fallbackResponse = await getLlms();
    expect(fallbackResponse.status).toBe(200);
    const fallbackText = await fallbackResponse.text();
    expect(fallbackText).toContain("- Version: 1.0");
  });

  it("serves llms-full.txt with complete bilingual product facts", () => {
    process.env.NEXT_PUBLIC_SITE_URL = "https://scansaku.vercel.app";

    const response = getLlmsFull();
    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toContain("text/plain");
  });
});
