import { notFound } from "next/navigation";
import { ReleaseTimeline } from "@/components/sections/ReleaseTimeline";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getContent, isValidLocale } from "@/lib/content";
import { fetchGitHubReleases } from "@/lib/github/releases";
import { buildBreadcrumbJsonLd, serializeJsonLd } from "@/lib/seo/json-ld";
import { buildPageMetadata } from "@/lib/seo/metadata";

// Revalidasi halaman pembaruan setiap 1 jam agar catatan rilis GitHub tetap segar
export const revalidate = 3600;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    return {};
  }
  return buildPageMetadata(locale, "updates");
}

export default async function UpdatesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const content = getContent(locale);
  const dynamicReleases = await fetchGitHubReleases(locale);
  const releases =
    dynamicReleases.length > 0 ? dynamicReleases : content.releases;
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: locale === "id" ? "Beranda" : "Home", path: `/${locale}` },
    { name: content.pages.updates.heading, path: `/${locale}/updates` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeader
        as="h1"
        title={content.pages.updates.heading}
        subtitle={content.pages.updates.subheading}
      />

      <div className="mt-10">
        <ReleaseTimeline
          releases={releases}
          releasesUrl={content.profile.releasesUrl}
          emptyMessage={content.updatesPage.emptyMessage}
          viewReleaseLabel={content.updatesPage.viewReleaseLabel}
          addedLabel={content.updatesPage.addedLabel}
          fixedLabel={content.updatesPage.fixedLabel}
          improvedLabel={content.updatesPage.improvedLabel}
        />
      </div>
    </div>
    </>
  );
}
