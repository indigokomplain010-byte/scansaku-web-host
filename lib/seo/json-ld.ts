import type {
  FaqItem,
  GuideStep,
  Locale,
  SiteContent,
} from "@/lib/content/types";
import { getSiteUrl } from "./site-url";

// Menghasilkan JSON-LD SoftwareApplication faktual tanpa rating/jumlah pengguna fiktif
export function buildSoftwareApplicationJsonLd(
  content: SiteContent,
  locale: Locale,
  versionOverride?: string | null
) {
  const { profile, features, screenshots } = content;
  const siteUrl = getSiteUrl();
  const resolvedVersion =
    versionOverride?.replace(/^v/i, "") ?? profile.latestVersion;

  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: profile.name,
    description: profile.description,
    url: `${siteUrl}/${locale}`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: `${profile.minAndroidVersion} (${profile.architecture})`,
    softwareRequirements: `${profile.minAndroidVersion}, ${profile.architecture}`,
    isAccessibleForFree: true,
    inLanguage: locale === "id" ? ["id", "en"] : ["en", "id"],
    license: `${profile.repoUrl}/blob/main/LICENSE`,
    downloadUrl: profile.latestApkUrl,
    sameAs: [profile.repoUrl],
    featureList: features.flatMap((cat) => cat.items.map((item) => item.title)),
    screenshot: screenshots.map((shot) => `${siteUrl}${shot.src}`),
    ...(resolvedVersion ? { softwareVersion: resolvedVersion } : {}),
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: locale === "id" ? "IDR" : "USD",
    },
  };
}

export function buildWebSiteJsonLd(content: SiteContent, locale: Locale) {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: content.profile.name,
    url: `${siteUrl}/${locale}`,
    inLanguage: locale,
    description: content.pages.home.description,
  };
}

export function buildBreadcrumbJsonLd(
  items: { name: string; path: string }[]
) {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  };
}

export function buildFaqJsonLd(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildHowToJsonLd(
  name: string,
  description: string,
  steps: { title: string; detail: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name,
    description,
    step: steps.map((step, idx) => ({
      "@type": "HowToStep",
      position: idx + 1,
      name: step.title,
      text: step.detail,
    })),
  };
}

// Serialisasi JSON-LD aman agar karakter '<' tidak bisa menutup tag <script>
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replaceAll("<", "\\u003c");
}

export function guideStepsToHowTo(steps: GuideStep[]) {
  return [...steps]
    .sort((a, b) => a.stepNumber - b.stepNumber)
    .map((s) => ({
      title: s.title,
      detail: s.tip ? `${s.instruction} ${s.tip}` : s.instruction,
    }));
}
