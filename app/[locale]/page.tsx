import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FeatureHighlightGrid } from "@/components/sections/FeatureHighlightGrid";
import { HeroSection } from "@/components/sections/HeroSection";
import { ScanWorkflowTabs } from "@/components/sections/ScanWorkflowTabs";
import { OfficialCtaButton } from "@/components/ui/OfficialCtaButton";
import { ParallaxLayer } from "@/components/ui/ParallaxLayer";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getContent, isValidLocale } from "@/lib/content";
import { getUseCases } from "@/lib/content/use-cases";
import { fetchLatestReleaseInfo } from "@/lib/github/releases";
import {
  buildSoftwareApplicationJsonLd,
  buildWebSiteJsonLd,
  serializeJsonLd,
} from "@/lib/seo/json-ld";
import { buildPageMetadata } from "@/lib/seo/metadata";

// Revalidasi beranda setiap 1 jam agar versi rilis terbaru tetap sinkron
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
  return buildPageMetadata(locale, "home");
}

export default async function HomePage({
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
  const latestRelease = await fetchLatestReleaseInfo();
  const featuredScreenshot = content.screenshots[0];
  const darkScreenshot = content.screenshots[1];
  const previewScreenshots = content.screenshots.slice(0, 4);
  const appJsonLd = buildSoftwareApplicationJsonLd(
    content,
    locale,
    latestRelease.version
  );
  const siteJsonLd = buildWebSiteJsonLd(content, locale);

  const quickSpecs =
    locale === "id"
      ? [
          { label: "Biaya & Iklan", value: "Gratis, tanpa iklan" },
          { label: "Izin Aplikasi", value: "Kamera saja (tanpa internet)" },
          { label: "Format Ekspor", value: "PDF, Word, JPG, PNG" },
          { label: "Kompatibilitas", value: "Android 10+ (64-bit arm64)" },
        ]
      : [
          { label: "Price & Ads", value: "Free, no ads" },
          { label: "Permissions", value: "Camera only (no internet)" },
          { label: "Export Formats", value: "PDF, Word, JPG, PNG" },
          { label: "Compatibility", value: "Android 10+ (64-bit arm64)" },
        ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(appJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(siteJsonLd) }}
      />

      <HeroSection
        locale={locale}
        content={content}
        featuredScreenshot={featuredScreenshot}
        darkScreenshot={darkScreenshot}
        latestVersion={latestRelease.version}
      />

      <Reveal>
        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <SectionHeader
            title={content.home.highlightsTitle}
            subtitle={content.home.highlightsSubtitle}
          />
          <div className="mt-8">
            <FeatureHighlightGrid
              locale={locale}
              categories={content.features}
              mode="summary"
            />
          </div>

          <dl className="mt-10 grid gap-4 rounded-2xl border border-border bg-surface p-5 sm:grid-cols-2 lg:grid-cols-4">
            {quickSpecs.map((spec) => (
              <div key={spec.label}>
                <dt className="text-xs font-medium text-muted">
                  {spec.label}
                </dt>
                <dd className="mt-1 text-sm font-semibold text-foreground">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </Reveal>

      <ScanWorkflowTabs
        locale={locale}
        title={content.home.workflowTitle}
        subtitle={content.home.workflowSubtitle}
        viewScreenshotLabel={content.home.workflowViewScreenshotLabel}
        stages={content.home.workflowStages}
        screenshots={content.screenshots}
      />

      <section className="overflow-x-clip border-y border-border bg-surface py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <Reveal variant="fadeLeft" className="lg:col-span-5">
              <h2 className="text-2xl font-bold tracking-tight text-foreground">
                {content.home.privacyBannerTitle}
              </h2>
              <div className="mt-4">
                <OfficialCtaButton
                  href={`/${locale}/privacy`}
                  variant="secondary"
                >
                  {content.nav.find((item) => item.key === "privacy")?.label}
                </OfficialCtaButton>
              </div>
            </Reveal>
            <Reveal variant="fadeRight" delay={0.12} className="lg:col-span-7">
              <ul className="space-y-3">
                {content.home.privacyBannerPoints.map((point) => (
                  <li
                    key={point}
                    className="rounded-xl border border-border bg-surface-elevated px-4 py-3 text-sm leading-relaxed text-foreground"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {previewScreenshots.length > 0 ? (
        <Reveal>
          <section className="mx-auto max-w-6xl overflow-x-clip px-4 py-14 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <SectionHeader title={content.home.screenshotsPreviewTitle} />
              <OfficialCtaButton
                href={`/${locale}/screenshots`}
                variant="secondary"
              >
                {content.home.screenshotsPreviewCta}
              </OfficialCtaButton>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 py-6 sm:grid-cols-4">
              {previewScreenshots.map((shot, idx) => (
                <ParallaxLayer
                  key={shot.id}
                  offset={idx % 2 === 0 ? 32 : -28}
                  className="flex"
                >
                  <Reveal variant="scaleIn" delay={idx * 0.1} className="flex w-full">
                    <Link
                      href={`/${locale}/screenshots#${shot.id}`}
                      aria-label={shot.title}
                      className="group w-full overflow-hidden rounded-2xl border border-border bg-surface p-2 transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-brand/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                    >
                      <Image
                        src={shot.src}
                        alt={shot.alt}
                        width={shot.width}
                        height={shot.height}
                        className="h-auto w-full rounded-xl transition-transform duration-200 group-hover:scale-[1.02]"
                        sizes="(max-width: 640px) 45vw, 240px"
                      />
                    </Link>
                  </Reveal>
                </ParallaxLayer>
              ))}
            </div>
          </section>
        </Reveal>
      ) : null}

      <Reveal>
        <section className="border-t border-border bg-surface py-12">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-xl font-bold text-foreground sm:text-2xl">
              {locale === "id" ? "Panduan Populer" : "Popular Guides"}
            </h2>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {useCases.map((uc, idx) => (
                <Reveal key={uc.slug} delay={idx * 0.1} className="flex">
                  <Link
                    href={`/${locale}/use-cases/${uc.slug}`}
                    className="w-full rounded-xl border border-border bg-surface-elevated p-5 transition-colors hover:border-brand/40"
                  >
                    <h3 className="text-base font-semibold text-foreground">
                      {uc.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {uc.summary}
                    </p>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </Reveal>
    </>
  );
}
