import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "404 | ScanSaku",
  description: "Halaman tidak ditemukan.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function GlobalNotFound() {
  return (
    <html lang="id" className={`${geistSans.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col items-center justify-center bg-background px-4 text-center text-foreground">
        <h1 className="text-3xl font-bold tracking-tight">404</h1>
        <p className="mt-2 text-sm text-muted">
          Halaman tidak ditemukan / Page not found.
        </p>
        <Link
          href="/id"
          className="mt-6 inline-flex min-h-[40px] items-center rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-hover"
        >
          Beranda ScanSaku
        </Link>
      </body>
    </html>
  );
}
