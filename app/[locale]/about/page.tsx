import { notFound } from "next/navigation";
import { OfficialCtaButton } from "@/components/ui/OfficialCtaButton";
import { Reveal } from "@/components/ui/Reveal";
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
  return buildPageMetadata(locale, "about");
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const content = getContent(locale);
  const { profile, aboutPage } = content;
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: locale === "id" ? "Beranda" : "Home", path: `/${locale}` },
    { name: content.pages.about.heading, path: `/${locale}/about` },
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
        title={content.pages.about.heading}
        subtitle={content.pages.about.subheading}
      />

      <Reveal>
        <section className="mt-10 border-t border-border pt-8">
          <h2 className="text-xl font-bold text-foreground">
            {aboutPage.purposeTitle}
          </h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-muted sm:text-base">
            {aboutPage.purposeParagraphs.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal delay={0.1}>
        <section className="mt-10 rounded-2xl border border-border bg-surface-elevated p-6 sm:p-8">
        <h2 className="text-xl font-bold text-foreground">
          {aboutPage.specsTitle}
        </h2>
        <dl className="mt-5 grid gap-5 sm:grid-cols-2">
          <div>
            <dt className="text-xs font-medium text-muted">
              {aboutPage.platformLabel}
            </dt>
            <dd className="mt-1 text-sm font-semibold text-foreground">
              {profile.minAndroidVersion}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-muted">
              {aboutPage.architectureLabel}
            </dt>
            <dd className="mt-1 text-sm font-semibold text-foreground">
              {profile.architecture}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-muted">
              {aboutPage.techStackLabel}
            </dt>
            <dd className="mt-1 text-sm font-semibold text-foreground">
              {profile.techStack.join(", ")}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-muted">
              {aboutPage.licenseLabel}
            </dt>
            <dd className="mt-1 text-sm font-semibold text-foreground">
              {profile.licenseName}
            </dd>
          </div>
        </dl>

        <ul className="mt-6 space-y-2 border-t border-border pt-5 text-sm text-muted">
          {profile.licenseSummary.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <span
                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-3">
          <OfficialCtaButton href={profile.repoUrl} external variant="secondary">
            {aboutPage.repoLabel}
          </OfficialCtaButton>
          <OfficialCtaButton href={`/${locale}/download`} variant="primary">
            {content.home.primaryCta}
          </OfficialCtaButton>
        </div>
        </section>
      </Reveal>

      <Reveal delay={0.12}>
        <section className="mt-10 border-t border-border pt-8">
          <h2 className="text-lg font-bold text-foreground">
            {aboutPage.buildFromSourceTitle}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            {aboutPage.buildFromSourceNote}
          </p>
        </section>
      </Reveal>
    </div>
    </>
  );
}
