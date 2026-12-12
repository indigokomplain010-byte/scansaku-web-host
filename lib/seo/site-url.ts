// Sumber tunggal URL dasar situs untuk canonical, sitemap, robots, dan llms.txt
export function getSiteUrl(): string {
  const configured =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "");

  const raw = configured.trim() || "https://scansaku.vercel.app";
  return raw.replace(/\/+$/, "");
}
