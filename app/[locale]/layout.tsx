import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SplashPreloader } from "@/components/layout/SplashPreloader";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { getContent, isValidLocale, SUPPORTED_LOCALES } from "@/lib/content";

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const content = getContent(locale);

  return (
    <div lang={locale} className="flex min-h-full flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        {locale === "id" ? "Langsung ke konten utama" : "Skip to main content"}
      </a>

      <MotionProvider>
        <SplashPreloader />
        <SiteHeader
          locale={locale}
          appName={content.profile.name}
          iconPath={content.profile.iconPath}
          nav={content.nav}
        />

        <main id="main-content" className="flex-1">
          {children}
        </main>

        <SiteFooter content={content} />
      </MotionProvider>
    </div>
  );
}
