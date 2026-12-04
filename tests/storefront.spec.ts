import { expect, test } from "@playwright/test";

test("home, contact links and images are healthy", async ({ page }) => {
  const consoleErrors: string[] = [];
  page.on("console", (message) => { if (message.type() === "error") consoleErrors.push(message.text()); });
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /Fresh bakery favourites/i })).toBeVisible();
  await expect(page.locator('a[href="tel:+919850300280"]').first()).toBeVisible();
  await expect(page.locator('a[href*="google.com/maps"]').first()).toHaveAttribute("href", /New\+Bombay\+Bakery/);
  const brokenImages = await page.locator("img").evaluateAll((images) => images.filter((image) => !(image as HTMLImageElement).complete || (image as HTMLImageElement).naturalWidth === 0).length);
  expect(brokenImages).toBe(0);
  expect(consoleErrors).toEqual([]);
});

test("menu filters and variant pricing work", async ({ page }) => {
  await page.goto("/menu");
  await page.getByPlaceholder(/Search cakes/i).fill("Black Forest");
  await expect(page.getByRole("article")).toHaveCount(1);
  await page.getByRole("link", { name: /Black Forest Cake/i }).first().click();
  const select = page.getByLabel("Choose size");
  await expect(select).toBeVisible();
  await select.selectOption({ label: "1 kg" });
  await page.getByRole("button", { name: /Add Black Forest Cake/i }).click();
  await page.goto("/cart");
  await expect(page.getByRole("heading", { name: "Black Forest Cake" })).toBeVisible();
  await expect(page.getByText("1 kg", { exact: false })).toBeVisible();
});

test("checkout creates a WhatsApp order with item and total", async ({ page, context }) => {
  await page.goto("/menu/celebration-cakes/black-forest-cake");
  await page.getByRole("button", { name: /Add Black Forest Cake/i }).click();
  await page.goto("/cart");
  await page.getByLabel("Customer name").fill("Test Customer");
  await page.getByLabel("Customer phone").fill("9876543210");
  await page.getByLabel("Preferred date and time").fill("2026-12-10T16:00");
  const popup = context.waitForEvent("page");
  await page.getByRole("button", { name: "Continue on WhatsApp" }).click();
  const whatsapp = await popup;
  expect(whatsapp.url()).toContain("wa.me/919850300280");
  expect(decodeURIComponent(whatsapp.url())).toContain("Black Forest Cake");
  expect(decodeURIComponent(whatsapp.url())).toContain("Known total");
});
