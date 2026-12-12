import Link from "next/link";
import { notFound } from "next/navigation";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { GuideStepsList } from "@/components/sections/GuideStepsList";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getContent, isValidLocale } from "@/lib/content";
import { getUseCases } from "@/lib/content/use-cases";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildHowToJsonLd,
  guideStepsToHowTo,
  serializeJsonLd,
} from "@/lib/seo/json-ld";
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
  return buildPageMetadata(locale, "howToUse");
}

export default async function HowToUsePage({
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
  const installSteps = content.guides.filter((g) => g.group === "install");
  const usageSteps = content.guides.filter((g) => g.group === "usage");

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: locale === "id" ? "Beranda" : "Home", path: `/${locale}` },
    { name: content.pages.howToUse.heading, path: `/${locale}/how-to-use` },
  ]);
  const howToJsonLd = buildHowToJsonLd(
    content.pages.howToUse.heading,
    content.pages.howToUse.description,
    guideStepsToHowTo(usageSteps)
  );
  const faqJsonLd = buildFaqJsonLd(content.faqs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(howToJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqJsonLd) }}
      />

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <SectionHeader
          as="h1"
          title={content.pages.howToUse.heading}
          subtitle={content.pages.howToUse.subheading}
        />

        <section className="mt-10">
          <h2 className="text-xl font-bold text-foreground">
            {content.howToUsePage.installTitle}
          </h2>
          <div className="mt-4">
            <GuideStepsList steps={installSteps} />
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-xl font-bold text-foreground">
            {content.howToUsePage.usageTitle}
          </h2>
          <div className="mt-4">
            <GuideStepsList steps={usageSteps} />
          </div>
        </section>

        <Reveal>
          <section className="mt-12">
            <h2 className="text-xl font-bold text-foreground">
              {locale === "id" ? "Panduan Spesifik" : "Specific Guides"}
            </h2>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {useCases.map((uc) => (
                <Link
                  key={uc.slug}
                  href={`/${locale}/use-cases/${uc.slug}`}
                  className="rounded-xl border border-border bg-surface-elevated p-5 transition-colors hover:border-brand/40"
                >
                  <h3 className="text-base font-semibold text-foreground">
                    {uc.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {uc.summary}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        </Reveal>

        <Reveal delay={0.1}>
          <section className="mt-12">
            <h2 className="text-xl font-bold text-foreground">
              {content.howToUsePage.faqTitle}
          </h2>
          <div className="mt-4">
              <FaqAccordion
                faqs={content.faqs}
                categoryLabels={content.howToUsePage.faqCategories}
              />
            </div>
          </section>
        </Reveal>
      </div>
    </>
  );
}
