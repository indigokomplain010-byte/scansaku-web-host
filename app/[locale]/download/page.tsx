import Image from "next/image";
import { notFound } from "next/navigation";
import { GuideStepsList } from "@/components/sections/GuideStepsList";
import { ApkQrCode } from "@/components/ui/ApkQrCode";
import { Badge } from "@/components/ui/badge";
import { OfficialCtaButton } from "@/components/ui/OfficialCtaButton";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getContent, isValidLocale } from "@/lib/content";
import { fetchLatestReleaseInfo } from "@/lib/github/releases";
import {
  buildBreadcrumbJsonLd,
  buildSoftwareApplicationJsonLd,
  serializeJsonLd,
} from "@/lib/seo/json-ld";
import { buildPageMetadata } from "@/lib/seo/metadata";

// Revalidasi halaman unduhan setiap 1 jam agar ukuran APK rilis terbaru tetap akurat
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
  return buildPageMetadata(locale, "download");
}

export default async function DownloadPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const content = getContent(locale);
  const { profile, downloadPage, guides } = content;
  const latestRelease = await fetchLatestReleaseInfo();
  const resolvedVersion =
    latestRelease.version ??
    (profile.latestVersion
      ? `v${profile.latestVersion}`
      : downloadPage.versionFallback);
  const resolvedApkSize =
    profile.apkSizeLabel ??
    latestRelease.apkSize ??
    downloadPage.sizeFallback;
  const installSteps = guides.filter((step) => step.group === "install");
  const jsonLd = buildSoftwareApplicationJsonLd(
    content,
    locale,
    latestRelease.version
  );
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: locale === "id" ? "Beranda" : "Home", path: `/${locale}` },
    { name: content.pages.download.heading, path: `/${locale}/download` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <SectionHeader
          as="h1"
          title={content.pages.download.heading}
          subtitle={content.pages.download.subheading}
        />

        <section className="mt-8 rounded-2xl border border-border bg-surface-elevated p-6 sm:p-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <Image
                src={profile.iconPath}
                alt={profile.name}
                width={64}
                height={64}
                className="h-16 w-16 rounded-2xl border border-border"
                priority
              />
              <div>
                <h2 className="text-xl font-bold text-foreground">
                  {profile.name}
                </h2>
                <div className="mt-1.5 flex flex-wrap gap-2">
                  <Badge variant="android">{profile.minAndroidVersion}</Badge>
                  <Badge variant="neutral">{profile.architecture}</Badge>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2.5 sm:items-end">
              <OfficialCtaButton href={profile.latestApkUrl} external>
                {downloadPage.downloadButtonLabel}
              </OfficialCtaButton>
              <a
                href={profile.releasesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[28px] items-center text-xs font-medium text-brand-ink hover:underline"
              >
                {downloadPage.allReleasesLabel}
              </a>
            </div>
          </div>

          <div className="mt-6">
            <ApkQrCode
              url={profile.latestApkUrl}
              title={downloadPage.qrTitle}
              description={downloadPage.qrDescription}
            />
          </div>

          <dl className="mt-8 grid gap-4 border-t border-border pt-6 sm:grid-cols-3">
            <div>
              <dt className="text-xs font-medium text-muted">
                {downloadPage.versionLabel}
              </dt>
              <dd className="mt-1 text-sm font-semibold text-foreground">
                {resolvedVersion}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-muted">
                {downloadPage.sizeLabel}
              </dt>
              <dd className="mt-1 text-sm font-semibold text-foreground">
                {resolvedApkSize}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-muted">
                {downloadPage.requirementsTitle}
              </dt>
              <dd className="mt-1 text-sm font-semibold text-foreground">
                {profile.minAndroidVersion}, {profile.architecture}
              </dd>
            </div>
          </dl>
        </section>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <section className="rounded-2xl border border-border bg-surface p-6">
            <h2 className="text-lg font-bold text-foreground">
              {downloadPage.securityTitle}
            </h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted">
              {downloadPage.securityPoints.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-border bg-surface p-6">
            <h2 className="text-lg font-bold text-foreground">
              {downloadPage.installTitle}
            </h2>
            <div className="mt-4">
              <GuideStepsList steps={installSteps} />
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
