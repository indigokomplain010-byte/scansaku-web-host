import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { OfficialCtaButton } from "@/components/ui/OfficialCtaButton";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getContent, isValidLocale, SUPPORTED_LOCALES } from "@/lib/content";
import { getUseCaseBySlug, getUseCases } from "@/lib/content/use-cases";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildHowToJsonLd,
  serializeJsonLd,
} from "@/lib/seo/json-ld";
import { buildUseCaseMetadata } from "@/lib/seo/metadata";

export function generateStaticParams() {
  return SUPPORTED_LOCALES.flatMap((locale) =>
    getUseCases(locale).map((uc) => ({ locale, slug: uc.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) {
    return {};
  }
  return buildUseCaseMetadata(locale, slug);
}

export default async function UseCasePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const guide = getUseCaseBySlug(locale, slug);
  if (!guide) {
    notFound();
  }

  const content = getContent(locale);
  const allUseCases = getUseCases(locale).filter((item) => item.slug !== slug);
  const screenshots = content.screenshots.filter((shot) =>
    guide.screenshotIds.includes(shot.id)
  );
  const faqs = content.faqs.filter((faq) => guide.faqIds.includes(faq.id));

  const homeLabel = locale === "id" ? "Beranda" : "Home";
  const featuresLabel = locale === "id" ? "Fitur" : "Features";
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: homeLabel, path: `/${locale}` },
    { name: featuresLabel, path: `/${locale}/features` },
    { name: guide.title, path: `/${locale}/use-cases/${guide.slug}` },
  ]);
  const howToJsonLd = buildHowToJsonLd(
    guide.title,
    guide.summary,
    guide.steps
  );
  const faqJsonLd = faqs.length > 0 ? buildFaqJsonLd(faqs) : null;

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
      {faqJsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqJsonLd) }}
        />
      ) : null}

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs text-muted">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link
                href={`/${locale}`}
                className="inline-flex min-h-[28px] items-center hover:text-foreground"
              >
                {homeLabel}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link
                href={`/${locale}/features`}
                className="inline-flex min-h-[28px] items-center hover:text-foreground"
              >
                {featuresLabel}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="font-medium text-foreground">{guide.title}</li>
          </ol>
        </nav>

        <SectionHeader
          as="h1"
          title={guide.title}
          subtitle={guide.summary}
        />

        <section className="mt-8 rounded-2xl border border-border bg-surface-elevated p-6">
          <h2 className="text-base font-bold text-foreground">
            {locale === "id" ? "Ringkasan Cepat" : "Quick Summary"}
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-foreground sm:text-base">
            {guide.directAnswer}
          </p>
          <ul className="mt-4 grid gap-2.5 border-t border-border pt-4 text-sm text-muted sm:grid-cols-2">
            {guide.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-foreground">
            {locale === "id" ? "Langkah Penggunaan" : "Step-by-Step Guide"}
          </h2>
          <ol className="mt-4 grid gap-4 sm:grid-cols-2">
            {guide.steps.map((step, idx) => (
              <li
                key={step.title}
                className="rounded-xl border border-border bg-surface-elevated p-5"
              >
                <div className="flex items-start gap-3">
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand text-xs font-bold text-white">
                    {idx + 1}
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-foreground">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      {step.detail}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {screenshots.length > 0 ? (
          <section className="mt-12">
            <h2 className="text-xl font-bold text-foreground">
              {locale === "id"
                ? "Tampilan Aplikasi Terkait"
                : "Related App Screens"}
            </h2>
            <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {screenshots.map((shot) => (
                <Link
                  key={shot.id}
                  href={`/${locale}/screenshots#${shot.id}`}
                  aria-label={shot.title}
                  className="group overflow-hidden rounded-2xl border border-border bg-surface p-2 transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-brand/40"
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
              ))}
            </div>
          </section>
        ) : null}

        {faqs.length > 0 ? (
          <section className="mt-12">
            <h2 className="text-xl font-bold text-foreground">
              {locale === "id" ? "Pertanyaan Terkait" : "Related Questions"}
            </h2>
            <div className="mt-4">
              <FaqAccordion faqs={faqs} />
            </div>
          </section>
        ) : null}

        <section className="mt-12 border-t border-border pt-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-foreground">
                {locale === "id"
                  ? "Siap Memakai ScanSaku?"
                  : "Ready to Try ScanSaku?"}
              </h2>
              <p className="mt-1 text-sm text-muted">
                {content.profile.minAndroidVersion}, {content.profile.architecture}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <OfficialCtaButton href={`/${locale}/download`} variant="primary">
                {content.home.primaryCta}
              </OfficialCtaButton>
              <OfficialCtaButton
                href={`/${locale}/features`}
                variant="secondary"
              >
                {content.home.secondaryCta}
              </OfficialCtaButton>
            </div>
          </div>

          {allUseCases.length > 0 ? (
            <div className="mt-8">
              <h3 className="text-sm font-semibold text-foreground">
                {locale === "id" ? "Panduan Lainnya" : "More Guides"}
              </h3>
              <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                {allUseCases.map((other) => (
                  <li key={other.slug}>
                    <Link
                      href={`/${locale}/use-cases/${other.slug}`}
                      className="block rounded-xl border border-border bg-surface p-4 text-sm font-medium text-foreground transition-colors hover:border-brand/40"
                    >
                      {other.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </section>
      </div>
    </>
  );
}
