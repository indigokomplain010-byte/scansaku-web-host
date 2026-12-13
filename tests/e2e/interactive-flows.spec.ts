import { expect, test } from "@playwright/test";

test.describe("Interactive user flows", () => {
  test("toggles theme persistently and switches language across pages", async ({
    page,
  }) => {
    await page.goto("/id");
    const themeToggle = page.getByRole("button", {
      name: /Ganti ke tema (gelap|terang)/i,
    });
    const beforeTheme = await page.locator("html").getAttribute("data-theme");
    await themeToggle.click();
    const afterTheme = await page.locator("html").getAttribute("data-theme");
    expect(afterTheme).not.toBe(beforeTheme);

    await page.reload();
    await expect(page.locator("html")).toHaveAttribute(
      "data-theme",
      afterTheme ?? "dark"
    );

    await page.getByRole("link", { name: "Switch language to English" }).click();
    await expect(page).toHaveURL(/\/en$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
  });

  test("toggles FAQ accordion, opens/closes screenshot dialog, and switches workflow tabs", async ({
    page,
  }) => {
    await page.goto("/id");
    const tab3 = page.getByRole("tab", { name: /Filter Dokumen/i });
    await tab3.click();
    await expect(tab3).toHaveAttribute("aria-selected", "true");

    await page.goto("/id/how-to-use");
    const triggers = page.locator('[data-slot="accordion-trigger"]');
    await expect(triggers.nth(0)).toHaveAttribute("aria-expanded", "true");
    await triggers.nth(1).click();
    await expect(triggers.nth(1)).toHaveAttribute("aria-expanded", "true");

    await page.goto("/id/screenshots");
    await page
      .getByRole("button", { name: "Beranda (Mode Terang)" })
      .first()
      .click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await dialog.getByRole("button", { name: /Tutup/i }).click();
    await expect(dialog).not.toBeVisible();
  });

  test("validates ContactForm, toggles bug issue link, and controls mobile drawer + QR visibility", async ({
    page,
  }) => {
    await page.goto("/id/contact");
    await page.getByRole("button", { name: "Buka Draf Email Resmi" }).click();
    await expect(page.getByRole("alert").first()).toBeVisible();

    await page.selectOption("#contact-category", "bug");
    await expect(
      page.getByRole("link", { name: "Buat Laporan di GitHub Issues" })
    ).toBeVisible();

    await page.setViewportSize({ width: 320, height: 568 });
    await page.goto("/id/download");
    const qrSvg = page.getByRole("img", { name: /Scan dari HP Android/i });
    await expect(qrSvg).toBeHidden();

    const menuButton = page.getByRole("button", { name: /Buka menu navigasi/i });
    await menuButton.click();
    await expect(
      page.getByRole("navigation", { name: "Menu seluler" })
    ).toBeVisible();

    await page.setViewportSize({ width: 1280, height: 800 });
    await expect(qrSvg).toBeVisible();
  });
});
