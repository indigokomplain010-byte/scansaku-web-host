import type { Metadata } from "next";
import { getContent } from "@/lib/content";
import type { Locale, PageKey } from "@/lib/content/types";
import { getAllUseCasePairs, getUseCaseBySlug } from "@/lib/content/use-cases";
import { getSiteUrl } from "./site-url";

const PAGE_SEGMENTS: Record<PageKey, string> = {
  home: "",
  features: "/features",
  screenshots: "/screenshots",
  about: "/about",
  howToUse: "/how-to-use",
  updates: "/updates",
  download: "/download",
  contact: "/contact",
  privacy: "/privacy",
};

const KEYWORDS_BY_LOCALE: Record<Locale, string[]> = {
  id: [
    "ScanSaku",
    "aplikasi scan dokumen Android",
    "scanner PDF Android gratis",
    "scan KTP offline Android",
    "scanner dokumen tanpa iklan",
    "scan foto ke PDF Word Android",
    "pemindai dokumen offline",
  ],
  en: [
    "ScanSaku",
    "Android document scanner",
    "offline PDF scanner Android",
    "free document scanner no ads",
    "scan ID card Android A4",
    "scan photo to PDF Word Android",
    "open source document scanner",
  ],
};

const DEFAULT_ROBOTS: Metadata["robots"] = {
  index: true,
  follow: true,
  googleBot: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
};

export function buildPageMetadata(locale: Locale, pageKey: PageKey): Metadata {
  const content = getContent(locale);
  const page = content.pages[pageKey];
  const segment = PAGE_SEGMENTS[pageKey];
  const siteUrl = getSiteUrl();
  const canonicalUrl = `${siteUrl}/${locale}${segment}`;
  const idUrl = `${siteUrl}/id${segment}`;
  const enUrl = `${siteUrl}/en${segment}`;

  return {
    title: pageKey === "home" ? { absolute: page.title } : page.title,
    description: page.description,
    keywords: KEYWORDS_BY_LOCALE[locale],
    robots: DEFAULT_ROBOTS,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        id: idUrl,
        en: enUrl,
        "x-default": idUrl,
      },
      types: {
        "text/plain": `${siteUrl}/llms.txt`,
      },
    },
    openGraph: {
      title: page.title,
      description: page.description,
      siteName: content.profile.name,
      type: "website",
      locale: locale === "id" ? "id_ID" : "en_US",
      alternateLocale: locale === "id" ? "en_US" : "id_ID",
      url: canonicalUrl,
      images: [
        {
          url: `${siteUrl}/${locale}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: content.profile.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
      images: [`${siteUrl}/${locale}/opengraph-image`],
    },
  };
}

export function buildUseCaseMetadata(locale: Locale, slug: string): Metadata {
  const guide = getUseCaseBySlug(locale, slug);
  if (!guide) {
    return {};
  }

  const siteUrl = getSiteUrl();
  const pair = getAllUseCasePairs().find(
    (p) => p.idSlug === slug || p.enSlug === slug,
  );
  const idUrl = `${siteUrl}/id/use-cases/${pair?.idSlug ?? slug}`;
  const enUrl = `${siteUrl}/en/use-cases/${pair?.enSlug ?? slug}`;
  const canonicalUrl = locale === "id" ? idUrl : enUrl;

  return {
    title: guide.metaTitle,
    description: guide.metaDescription,
    keywords: KEYWORDS_BY_LOCALE[locale],
    robots: DEFAULT_ROBOTS,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        id: idUrl,
        en: enUrl,
        "x-default": idUrl,
      },
    },
    openGraph: {
      title: guide.metaTitle,
      description: guide.metaDescription,
      siteName: "ScanSaku",
      type: "article",
      locale: locale === "id" ? "id_ID" : "en_US",
      url: canonicalUrl,
      images: [
        {
          url: `${siteUrl}/${locale}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: "ScanSaku",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: guide.metaTitle,
      description: guide.metaDescription,
      images: [`${siteUrl}/${locale}/opengraph-image`],
    },
  };
}
