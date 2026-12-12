"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/content/types";
import { getAllUseCasePairs } from "@/lib/content/use-cases";

interface LanguageSwitcherProps {
  locale: Locale;
}

export function LanguageSwitcher({ locale }: LanguageSwitcherProps) {
  const pathname = usePathname() || `/${locale}`;
  const targetLocale: Locale = locale === "id" ? "en" : "id";

  // Tangani slug panduan use-case yang berbeda antar bahasa
  let targetHref = pathname.replace(
    new RegExp(`^/${locale}(?=/|$)`),
    `/${targetLocale}`
  );

  const useCasePrefix = `/${locale}/use-cases/`;
  if (pathname.startsWith(useCasePrefix)) {
    const slug = pathname.slice(useCasePrefix.length);
    const pair = getAllUseCasePairs().find(
      (p) => (locale === "id" ? p.idSlug : p.enSlug) === slug
    );
    if (pair) {
      const nextSlug = targetLocale === "id" ? pair.idSlug : pair.enSlug;
      targetHref = `/${targetLocale}/use-cases/${nextSlug}`;
    }
  }

  return (
    <Link
      href={targetHref === pathname ? `/${targetLocale}` : targetHref}
      hrefLang={targetLocale}
      aria-label={
        locale === "id" ? "Switch language to English" : "Ganti bahasa ke Indonesia"
      }
      className="inline-flex h-10 items-center rounded-lg border border-border bg-surface px-3 text-xs font-semibold text-foreground transition-colors hover:bg-surface-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:h-9 sm:px-2.5"
    >
      {locale === "id" ? "EN" : "ID"}
    </Link>
  );
}
