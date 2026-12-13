import Link from "next/link";
import { notFound } from "next/navigation";
import { FeatureHighlightGrid } from "@/components/sections/FeatureHighlightGrid";
import { OfficialCtaButton } from "@/components/ui/OfficialCtaButton";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getContent, isValidLocale } from "@/lib/content";
import { getUseCases } from "@/lib/content/use-cases";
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
  return buildPageMetadata(locale, "features");
}

export default async function FeaturesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const content = getContent(locale);
  const useCases = getUseCases(locale);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: locale === "id" ? "Beranda" : "Home", path: `/${locale}` },
    { name: content.pages.features.heading, path: `/${locale}/features` },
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
          title={content.pages.features.heading}
          subtitle={content.pages.features.subheading}
        />

        <div className="mt-10">
          <FeatureHighlightGrid
            locale={locale}
            categories={content.features}
            mode="full"
            viewScreenshotLabel={content.featuresPage.viewScreenshotLabel}
          />
        </div>

        <Reveal>
          <section className="mt-10 border-t border-border pt-8">
            <h2 className="text-lg font-bold text-foreground">
              {locale === "id" ? "Panduan Penggunaan" : "Workflow Guides"}
            </h2>
            <ul className="mt-4 grid gap-3 md:grid-cols-3">
              {useCases.map((uc) => (
                <li key={uc.slug}>
                  <Link
                    href={`/${locale}/use-cases/${uc.slug}`}
                    className="block rounded-xl border border-border bg-surface p-4 text-sm font-medium text-foreground transition-colors hover:border-brand/40"
                  >
                    {uc.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>

        <div className="mt-10 flex flex-wrap gap-3">
          <OfficialCtaButton href={`/${locale}/download`} variant="primary">
            {content.home.primaryCta}
          </OfficialCtaButton>
          <OfficialCtaButton
            href={`/${locale}/screenshots`}
            variant="secondary"
          >
            {content.home.screenshotsPreviewCta}
          </OfficialCtaButton>
        </div>
      </div>
    </>
  );
}
