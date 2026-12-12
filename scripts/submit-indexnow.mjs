// Script pengiriman URL kanonik ke IndexNow (Bing, Yandex, dkk.) berdasarkan sitemap.xml
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const DEFAULT_SITE_URL = "https://scansaku.vercel.app";
const INDEXNOW_KEY =
  process.env.INDEXNOW_KEY?.trim() ||
  readFileSync(
    resolve(process.cwd(), "public/e2d7876b2fde4f478c1a24730fc2c59b.txt"),
    "utf8",
  ).trim();

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || DEFAULT_SITE_URL
).replace(/\/+$/, "");
const host = new URL(siteUrl).host;
const keyLocation = `${siteUrl}/${INDEXNOW_KEY}.txt`;
const sitemapUrl = `${siteUrl}/sitemap.xml`;

async function main() {
  const sitemapRes = await fetch(sitemapUrl);
  if (!sitemapRes.ok) {
    throw new Error(
      `Gagal memuat sitemap (${sitemapRes.status}): ${sitemapUrl}`,
    );
  }

  const xml = await sitemapRes.text();
  const urlList = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) =>
    match[1].trim(),
  );

  if (urlList.length === 0) {
    throw new Error("Tidak ada URL <loc> yang ditemukan di sitemap.xml.");
  }

  const payload = {
    host,
    key: INDEXNOW_KEY,
    keyLocation,
    urlList,
  };

  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(
      `IndexNow gagal (${response.status}): ${body || response.statusText}`,
    );
  }

  console.log(
    `IndexNow berhasil (${response.status}): mengirim ${urlList.length} URL ke api.indexnow.org`,
  );
  console.log(`keyLocation: ${keyLocation}`);
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
});
