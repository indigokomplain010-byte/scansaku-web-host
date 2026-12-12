"use client";

import { AnimatePresence, LayoutGroup } from "framer-motion";
import * as m from "framer-motion/m";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Locale, NavigationItem } from "@/lib/content/types";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeToggle } from "./ThemeToggle";

interface SiteHeaderProps {
  locale: Locale;
  appName: string;
  iconPath: string;
  nav: NavigationItem[];
}

export function SiteHeader({
  locale,
  appName,
  iconPath,
  nav,
}: SiteHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const primaryLinks = nav.filter((item) => item.key !== "download");
  const downloadItem = nav.find((item) => item.key === "download");

  const menuToggleLabel =
    locale === "id"
      ? mobileOpen
        ? "Tutup menu navigasi"
        : "Buka menu navigasi"
      : mobileOpen
        ? "Close navigation menu"
        : "Open navigation menu";

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href={`/${locale}`}
          className="flex shrink-0 items-center gap-2.5 font-bold tracking-tight text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          <Image
            src={iconPath}
            alt={appName}
            width={32}
            height={32}
            className="h-8 w-8 rounded-lg"
            priority
          />
          <span className="text-lg">{appName}</span>
        </Link>

        <LayoutGroup id="desktop-nav">
          <nav
            aria-label={locale === "id" ? "Navigasi utama" : "Primary navigation"}
            className="hidden items-center gap-0.5 min-[1180px]:flex"
          >
            {primaryLinks.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                    isActive
                      ? "text-brand-ink"
                      : "text-muted hover:text-foreground"
                  }`}
                >
                  {isActive ? (
                    <m.span
                      layoutId="active-nav-pill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-lg bg-brand-soft"
                      aria-hidden="true"
                    />
                  ) : null}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </LayoutGroup>

        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle locale={locale} />
          <LanguageSwitcher locale={locale} />
          {downloadItem ? (
            <Link
              href={downloadItem.href}
              aria-current={pathname === downloadItem.href ? "page" : undefined}
              className="hidden whitespace-nowrap rounded-lg bg-brand px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-hover active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:inline-flex"
            >
              {downloadItem.label}
            </Link>
          ) : null}

          <m.button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={menuToggleLabel}
            whileTap={{ scale: 0.92 }}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-foreground min-[1180px]:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {mobileOpen ? (
                <path d="M18 6L6 18M6 6l12 12" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </m.button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {mobileOpen ? (
          <m.nav
            id="mobile-navigation"
            aria-label={locale === "id" ? "Menu seluler" : "Mobile navigation"}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="border-t border-border bg-background px-4 min-[1180px]:hidden"
          >
            <ul className="flex flex-col gap-1 py-3">
              {nav.map((item) => {
                const isActive = pathname === item.href;
                const isDownload = item.key === "download";
                return (
                  <li key={item.key}>
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      aria-current={isActive ? "page" : undefined}
                      className={`block rounded-lg px-3 py-2.5 text-sm font-medium ${
                        isDownload
                          ? "mt-1 bg-brand text-center font-semibold text-white"
                          : isActive
                            ? "bg-brand-soft text-brand-ink"
                            : "text-foreground hover:bg-surface"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </m.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
