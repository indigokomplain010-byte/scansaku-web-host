import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "@rstest/core";
import { getContent, isValidLocale } from "@/lib/content";
import { getAllUseCasePairs, getUseCaseBySlug, getUseCases } from "@/lib/content/use-cases";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildHowToJsonLd,
  buildSoftwareApplicationJsonLd,
  buildWebSiteJsonLd,
  serializeJsonLd,
} from "@/lib/seo/json-ld";
import {
  isOfficialScanSakuUrl,
  isVerifiedScreenshotPath,
} from "@/lib/validation/urls";

describe("ScanSaku content integrity & bilingual parity", () => {
  const id = getContent("id");
  const en = getContent("en");

  it("keeps Indonesian and English feature categories and items in parity", () => {
    expect(id.features.map((c) => c.id)).toEqual(en.features.map((c) => c.id));
    id.features.forEach((cat, idx) => {
      expect(cat.items.map((i) => i.id)).toEqual(
        en.features[idx].items.map((i) => i.id)
      );
    });
  });

  it("keeps screenshots, guides, faqs, privacy sections, and use-cases in parity", () => {
    expect(id.screenshots.map((s) => s.id)).toEqual(
      en.screenshots.map((s) => s.id)
    );
    expect(id.faqs.map((f) => f.id)).toEqual(en.faqs.map((f) => f.id));
    expect(id.guides.length).toBe(en.guides.length);
    expect(id.privacySections.map((p) => p.id)).toEqual(
      en.privacySections.map((p) => p.id)
    );
    expect(getUseCases("id").length).toBe(getUseCases("en").length);
    expect(getAllUseCasePairs().length).toBe(3);
  });

  it("uses only official ScanSaku URLs and verified screenshot paths", () => {
    for (const content of [id, en]) {
      expect(isOfficialScanSakuUrl(content.profile.repoUrl)).toBe(true);
      expect(isOfficialScanSakuUrl(content.profile.releasesUrl)).toBe(true);
      expect(isOfficialScanSakuUrl(content.profile.latestApkUrl)).toBe(true);
      expect(isOfficialScanSakuUrl(content.profile.issuesUrl)).toBe(true);
      expect(
        isOfficialScanSakuUrl(`mailto:${content.profile.supportEmail}`)
      ).toBe(true);

      if (content.profile.donationUrl) {
        expect(isOfficialScanSakuUrl(content.profile.donationUrl)).toBe(true);
      }

      content.screenshots.forEach((shot) => {
        expect(isVerifiedScreenshotPath(shot.src)).toBe(true);
      });
    }
  });

  it("rejects unofficial download URLs", () => {
    expect(isOfficialScanSakuUrl("https://evil.example.com/ScanSaku.apk")).toBe(
      false
    );
    expect(
      isOfficialScanSakuUrl(
        "mailto:scansaku.official@gmail.com,attacker@evil.example.com"
      )
    ).toBe(false);
    expect(
      isOfficialScanSakuUrl(
        "mailto:scansaku.official@gmail.com?subject=Support"
      )
    ).toBe(true);
    expect(isVerifiedScreenshotPath("https://evil.example.com/fake.png")).toBe(
      false
    );
  });

  it("escapes closing script tag sequences when serializing JSON-LD", () => {
    const output = serializeJsonLd({ text: "</script><script>alert(1)" });
    expect(output).not.toContain("<");
    expect(output).toContain("\\u003c/script>");
  });

  it("builds factual JSON-LD schemas without unverified aggregateRating", () => {
    const appJsonLd = buildSoftwareApplicationJsonLd(id, "id");
    expect("aggregateRating" in appJsonLd).toBe(false);
    expect(appJsonLd.name).toBe("ScanSaku");
    expect(appJsonLd.featureList.length).toBeGreaterThan(0);

    const faqJsonLd = buildFaqJsonLd(id.faqs);
    expect(faqJsonLd.mainEntity.length).toBe(id.faqs.length);

    const howToJsonLd = buildHowToJsonLd(
      "Guide",
      "Summary",
      getUseCases("id")[0].steps
    );
    expect(howToJsonLd.step.length).toBe(4);
  });

  it("maintains bilingual parity and valid screenshots for home workflowStages", () => {
    expect(id.home.workflowStages.length).toBe(4);
    expect(en.home.workflowStages.length).toBe(4);

    const idShotIds = new Set(id.screenshots.map((s) => s.id));
    const enShotIds = new Set(en.screenshots.map((s) => s.id));

    for (let i = 0; i < id.home.workflowStages.length; i += 1) {
      const stageId = id.home.workflowStages[i];
      const stageEn = en.home.workflowStages[i];
      expect(stageId.id).toBe(stageEn.id);
      expect(stageId.stepNumber).toBe(stageEn.stepNumber);
      expect(stageId.screenshotId).toBe(stageEn.screenshotId);
      expect(idShotIds.has(stageId.screenshotId)).toBe(true);
      expect(enShotIds.has(stageEn.screenshotId)).toBe(true);
      expect(stageId.description).not.toContain("—");
      expect(stageEn.description).not.toContain("—");
    }
  });

  it("builds WebSite, BreadcrumbList, and version-overridden SoftwareApplication JSON-LD", () => {
    const website = buildWebSiteJsonLd(id, "id");
    expect(website["@type"]).toBe("WebSite");
    expect(website.inLanguage).toBe("id");

    const breadcrumbs = buildBreadcrumbJsonLd([
      { name: "Beranda", path: "/id" },
      { name: "Fitur", path: "/id/features" },
    ]);
    expect(breadcrumbs["@type"]).toBe("BreadcrumbList");
    expect(breadcrumbs.itemListElement[0].position).toBe(1);
    expect(breadcrumbs.itemListElement[1].position).toBe(2);

    const overriddenApp = buildSoftwareApplicationJsonLd(en, "en", "v2.1.0");
    expect(overriddenApp.softwareVersion).toBe("2.1.0");
  });

  it("validates locale resolution, use-case slug lookups, disk assets, and em-dash hygiene", () => {
    expect(isValidLocale("id")).toBe(true);
    expect(isValidLocale("en")).toBe(true);
    expect(isValidLocale("fr")).toBe(false);

    // Fallback ke default locale jika input tidak dikenali
    expect(getContent("fr" as never).locale).toBe("id");

    const pairs = getAllUseCasePairs();
    for (const pair of pairs) {
      expect(getUseCaseBySlug("id", pair.idSlug)?.slug).toBe(pair.idSlug);
      expect(getUseCaseBySlug("en", pair.enSlug)?.slug).toBe(pair.enSlug);
      expect(getUseCaseBySlug("id", pair.enSlug)).toBeUndefined();
    }
    expect(getUseCaseBySlug("id", "unknown-slug")).toBeUndefined();

    // Verifikasi seluruh aset screenshot dan ikon profil benar-benar ada di disk
    const publicDir = path.resolve(import.meta.dirname, "..", "public");
    for (const content of [id, en]) {
      const iconFile = path.join(
        publicDir,
        content.profile.iconPath.replace(/^\/+/, "")
      );
      expect(fs.existsSync(iconFile)).toBe(true);

      for (const shot of content.screenshots) {
        const shotFile = path.join(publicDir, shot.src.replace(/^\/+/, ""));
        expect(fs.existsSync(shotFile)).toBe(true);
      }
    }

    // Pastikan copywriting bebas filler em-dash '—'
    const idJson = JSON.stringify(id);
    const enJson = JSON.stringify(en);
    expect(idJson).not.toContain("—");
    expect(enJson).not.toContain("—");
  });
});
