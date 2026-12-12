import { notFound } from "next/navigation";
import { ScreenshotGallery } from "@/components/sections/ScreenshotGallery";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getContent, isValidLocale } from "@/lib/content";
import { buildBreadcrumbJsonLd, serializeJsonLd } from "@/lib/seo/json-ld";
import { buildPageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    return {};
  }
  return buildPageMetadata(locale, "screenshots");
}

export default async function ScreenshotsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const content = getContent(locale);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: locale === "id" ? "Beranda" : "Home", path: `/${locale}` },
    {
      name: content.pages.screenshots.heading,
      path: `/${locale}/screenshots`,
    },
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
        title={content.pages.screenshots.heading}
        subtitle={content.pages.screenshots.subheading}
      />

      <div className="mt-10">
        <ScreenshotGallery
          screenshots={content.screenshots}
          repoUrl={content.profile.repoUrl}
          emptyMessage={content.screenshotsPage.emptyMessage}
          closeLabel={content.screenshotsPage.closeLabel}
          prevLabel={content.screenshotsPage.prevLabel}
          nextLabel={content.screenshotsPage.nextLabel}
        />
      </div>
    </div>
    </>
  );
}
