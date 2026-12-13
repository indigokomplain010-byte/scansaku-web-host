import { expect, test } from "@playwright/test";

test.describe("Navigation, redirects, SEO & discovery routes", () => {
  test("redirects root / to /id and serves core Indonesian and English pages", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page).toHaveURL(/\/id$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "id");

    const routes = [
      "/id/features",
      "/id/screenshots",
      "/id/about",
      "/id/how-to-use",
      "/id/updates",
      "/id/download",
      "/id/contact",
      "/id/privacy",
      "/en",
      "/en/features",
      "/en/download",
      "/en/updates",
    ];

    for (const route of routes) {
      const response = await page.goto(route);
      expect(response?.status()).toBe(200);
      await expect(page.locator("h1").first()).toBeVisible();
    }
  });

  test("exposes valid SEO metadata, robots.txt, sitemap.xml, and llms.txt endpoints", async ({
    page,
    request,
  }) => {
    await page.goto("/id");
    const canonical = page.locator('link[rel="canonical"]');
    await expect(canonical).toHaveAttribute("href", /\/id$/);

    const robotsRes = await request.get("/robots.txt");
    expect(robotsRes.status()).toBe(200);
    const robotsBody = await robotsRes.text();
    expect(robotsBody).toContain("Sitemap:");

    const sitemapRes = await request.get("/sitemap.xml");
    expect(sitemapRes.status()).toBe(200);
    const sitemapBody = await sitemapRes.text();
    expect(sitemapBody).toContain("/id/download");
    expect(sitemapBody).toContain("/en/features");

    const llmsRes = await request.get("/llms.txt");
    expect(llmsRes.status()).toBe(200);
    expect(await llmsRes.text()).toContain("# ScanSaku");
  });

  test("returns 404 with noindex on unknown paths", async ({ page }) => {
    const response = await page.goto("/id/halaman-tidak-ditemukan");
    expect(response?.status()).toBe(404);
    const robotsMeta = page.locator('meta[name="robots"]').last();
    await expect(robotsMeta).toHaveAttribute("content", /noindex/);
  });
});
