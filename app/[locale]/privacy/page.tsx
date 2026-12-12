import { notFound } from "next/navigation";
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
  return buildPageMetadata(locale, "privacy");
}

export default async function PrivacyPage({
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
    { name: content.pages.privacy.heading, path: `/${locale}/privacy` },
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
        title={content.pages.privacy.heading}
        subtitle={content.pages.privacy.subheading}
      />

      <p className="mt-4 text-xs text-muted">
        {content.privacyPage.lastUpdatedLabel}:{" "}
        <time dateTime={content.privacyPage.lastUpdatedDate}>
          {content.privacyPage.lastUpdatedDate}
        </time>
      </p>

      <div className="mt-6 rounded-2xl border border-brand/30 bg-brand-soft p-5 text-sm font-medium leading-relaxed text-foreground">
        {content.privacyPage.summaryCallout}
      </div>

      <div className="mt-8 divide-y divide-border border-t border-border">
        {content.privacySections.map((section, idx) => (
          <Reveal key={section.id} delay={Math.min(idx * 0.08, 0.24)}>
            <section className="py-7">
              <h2 className="text-lg font-bold text-foreground">
                {section.title}
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-muted">
                {section.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>
        ))}
      </div>
    </div>
    </>
  );
}
