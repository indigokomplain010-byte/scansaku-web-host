import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SplashPreloader } from "@/components/layout/SplashPreloader";
import { MotionProvider } from "@/components/providers/MotionProvider";
import {
  DeferredFooter,
  RouteLoadingProvider,
} from "@/components/providers/RouteLoadingProvider";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { BackToTopButton } from "@/components/ui/BackToTopButton";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { getContent, isValidLocale, SUPPORTED_LOCALES } from "@/lib/content";
import { getSiteUrl } from "@/lib/seo/site-url";
import "../globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "ScanSaku: Pemindai Dokumen Android",
    template: "%s | ScanSaku",
  },
  description:
    "Pemindai dokumen untuk Android. Gratis, tanpa iklan, tanpa akun, dan jalan tanpa internet.",
  icons: {
    icon: [
      { url: "/favicon/favicon.ico", sizes: "any" },
      { url: "/favicon/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon/favicon-96x96.png", sizes: "96x96", type: "image/png" },
    ],
    apple: [{ url: "/favicon/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/favicon/site.webmanifest",
  other: {
    "page-type": "software",
    "site-kind": "software",
  },
};

// Inisialisasi tema sebelum render pertama agar sesuai perangkat atau pilihan tersimpan
const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('scansaku-theme');if(t==='light'||t==='dark'){document.documentElement.setAttribute('data-theme',t);}}catch(e){}})();`;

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
    <html
      lang={locale}
      data-type="software"
      suppressHydrationWarning
      className={`${geistSans.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <link
          rel="alternate"
          type="text/plain"
          title="ScanSaku LLMs Reference"
          href="/llms.txt"
        />
      </head>
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <MotionProvider>
          <RouteLoadingProvider>
            <SmoothScrollProvider>
              <ScrollProgress />
              <SplashPreloader />
              <a
                href="#main-content"
                className="sr-only! focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
              >
                {locale === "id"
                  ? "Langsung ke konten utama"
                  : "Skip to main content"}
              </a>

              <SiteHeader
                locale={locale}
                appName={content.profile.name}
                iconPath={content.profile.iconPath}
                nav={content.nav}
              />

              <main
                id="main-content"
                tabIndex={-1}
                className="flex-1 overflow-x-clip outline-none"
              >
                {children}
              </main>

              <DeferredFooter>
                <SiteFooter content={content} />
              </DeferredFooter>
              <BackToTopButton locale={locale} />
            </SmoothScrollProvider>
          </RouteLoadingProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
