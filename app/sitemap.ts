import type { MetadataRoute } from "next";
import { getAllUseCasePairs } from "@/lib/content/use-cases";
import { getSiteUrl } from "@/lib/seo/site-url";

const ROUTE_SEGMENTS = [
  "",
  "/features",
  "/screenshots",
  "/about",
  "/how-to-use",
  "/updates",
  "/download",
  "/contact",
  "/privacy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const now = new Date("2026-12-12");

  const coreRoutes: MetadataRoute.Sitemap = ROUTE_SEGMENTS.flatMap((segment) => {
    const idUrl = `${siteUrl}/id${segment}`;
    const enUrl = `${siteUrl}/en${segment}`;
    const alternates = {
      languages: {
        id: idUrl,
        en: enUrl,
        "x-default": idUrl,
      },
    };

    return [
      {
        url: idUrl,
        lastModified: now,
        changeFrequency:
          segment === "" || segment === "/updates" ? "weekly" : "monthly",
        priority: segment === "" ? 1.0 : segment === "/download" ? 0.9 : 0.8,
        alternates,
      },
      {
        url: enUrl,
        lastModified: now,
        changeFrequency:
          segment === "" || segment === "/updates" ? "weekly" : "monthly",
        priority: segment === "" ? 0.9 : 0.7,
        alternates,
      },
    ];
  });

  const useCaseRoutes: MetadataRoute.Sitemap = getAllUseCasePairs().flatMap(
    ({ idSlug, enSlug }) => {
      const idUrl = `${siteUrl}/id/use-cases/${idSlug}`;
      const enUrl = `${siteUrl}/en/use-cases/${enSlug}`;
      const alternates = {
        languages: {
          id: idUrl,
          en: enUrl,
          "x-default": idUrl,
        },
      };

      return [
        {
          url: idUrl,
          lastModified: now,
          changeFrequency: "monthly",
          priority: 0.8,
          alternates,
        },
        {
          url: enUrl,
          lastModified: now,
          changeFrequency: "monthly",
          priority: 0.7,
          alternates,
        },
      ];
    }
  );

  return [...coreRoutes, ...useCaseRoutes];
}
