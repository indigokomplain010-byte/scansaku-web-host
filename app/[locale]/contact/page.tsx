import { notFound } from "next/navigation";
import { ContactForm } from "@/components/sections/ContactForm";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { OfficialCtaButton } from "@/components/ui/OfficialCtaButton";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getContent, isValidLocale } from "@/lib/content";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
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
  return buildPageMetadata(locale, "contact");
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const content = getContent(locale);
  const { profile, contactPage, faqs } = content;
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: locale === "id" ? "Beranda" : "Home", path: `/${locale}` },
    { name: content.pages.contact.heading, path: `/${locale}/contact` },
  ]);
  const quickFaqs = faqs.slice(0, 3);
  const faqJsonLd = buildFaqJsonLd(quickFaqs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqJsonLd) }}
      />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <SectionHeader
          as="h1"
          title={content.pages.contact.heading}
          subtitle={content.pages.contact.subheading}
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="min-w-0 space-y-6 lg:col-span-5">
            <section className="rounded-2xl border border-border bg-surface-elevated p-6">
              <h2 className="text-lg font-bold text-foreground">
                {contactPage.channelsTitle}
              </h2>
              <dl className="mt-4 space-y-4 text-sm">
                <div>
                  <dt className="text-xs font-medium text-muted">
                    {contactPage.emailLabel}
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={`mailto:${profile.supportEmail}`}
                      className="inline-flex min-h-7 items-center font-semibold text-brand-ink hover:underline"
                    >
                      {profile.supportEmail}
                    </a>
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-medium text-muted">
                    {contactPage.issuesLabel}
                  </dt>
                  <dd className="mt-1 text-muted">
                    {contactPage.issuesDescription}
                  </dd>
                  <dd className="mt-2">
                    <OfficialCtaButton
                      href={profile.issuesUrl}
                      external
                      variant="secondary"
                    >
                      GitHub Issues
                    </OfficialCtaButton>
                  </dd>
                </div>
              </dl>
            </section>

            {profile.donationUrl ? (
              <section className="rounded-2xl border border-border bg-surface p-6">
                <h2 className="text-lg font-bold text-foreground">
                  {contactPage.supportTitle}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {contactPage.supportDescription}
                </p>
                <div className="mt-4">
                  <OfficialCtaButton
                    href={profile.donationUrl}
                    external
                    variant="secondary"
                  >
                    {contactPage.supportButtonLabel}
                  </OfficialCtaButton>
                </div>
              </section>
            ) : null}
          </div>

          <section className="min-w-0 rounded-2xl border border-border bg-surface-elevated p-4 sm:p-8 lg:col-span-7">
            <h2 className="text-lg font-bold text-foreground">
              {contactPage.formTitle}
            </h2>
            <div className="mt-4">
              <ContactForm
                locale={locale}
                labels={contactPage.formLabels}
                formNote={contactPage.formNote}
              />
            </div>
          </section>
        </div>

        <section className="mt-12">
          <h2 className="text-xl font-bold text-foreground">
            {contactPage.quickFaqTitle}
          </h2>
          <div className="mt-4">
            <FaqAccordion faqs={quickFaqs} />
          </div>
        </section>
      </div>
    </>
  );
}
