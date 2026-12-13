import { expect, test } from "@playwright/test";

const VIEWPORTS = [
  { name: "mobile-s", width: 320, height: 568 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "desktop", width: 1440, height: 900 },
] as const;

const KEY_ROUTES = [
  "/id",
  "/id/features",
  "/id/screenshots",
  "/id/download",
  "/id/contact",
  "/id/updates",
];

test.describe("Responsive overflow, error-free rendering & scroll progress reset", () => {
  for (const vp of VIEWPORTS) {
    test(`keeps zero horizontal overflow and zero console/HTTP errors on ${vp.name} (${vp.width}x${vp.height})`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });

      const consoleErrors: string[] = [];
      const pageErrors: string[] = [];
      const httpErrors: string[] = [];

      page.on("console", (msg) => {
        if (msg.type() === "error") {
          consoleErrors.push(msg.text());
        }
      });
      page.on("pageerror", (err) => pageErrors.push(err.message));
      page.on("response", (res) => {
        if (res.status() >= 400 && !res.url().includes("favicon")) {
          httpErrors.push(`${res.status()} ${res.url()}`);
        }
      });

      for (const route of KEY_ROUTES) {
        await page.goto(route, { waitUntil: "domcontentloaded" });
        await page.waitForTimeout(250);
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth
        );
        expect(overflow).toBeLessThanOrEqual(0);
      }

      expect(consoleErrors).toEqual([]);
      expect(pageErrors).toEqual([]);
      expect(httpErrors).toEqual([]);
    });
  }

  test("resets ScrollProgress to scaleX(0) after navigating from bottom of /id", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/id");

    await page.evaluate(() =>
      window.scrollTo(0, document.documentElement.scrollHeight)
    );
    await page.waitForTimeout(300);

    await page
      .locator("header nav")
      .getByRole("link", { name: "Fitur" })
      .click();
    await expect(page).toHaveURL(/\/id\/features$/);
    await page.waitForTimeout(700);

    const scrollY = await page.evaluate(() => window.scrollY);
    expect(scrollY).toBe(0);

    const progressStyle = await page
      .locator("div.fixed.top-0.right-0.left-0.z-50")
      .getAttribute("style");
    expect(progressStyle).toContain("scaleX(0)");
  });
});
