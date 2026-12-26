import { test, expect } from "@playwright/test";

test.use({ reducedMotion: "reduce" });

test("static homepage, previews, metadata and no requests for data", async ({ page }) => {
  const unexpected = [];
  page.on("request", (request) => {
    if (
      request.method() !== "GET" ||
      ["xhr", "fetch"].includes(request.resourceType()) ||
      new URL(request.url()).hostname !== "127.0.0.1"
    )
      unexpected.push(request.url());
  });
  const response = await page.goto("/");
  expect(await response.text()).toContain("Good work deserves");
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator("h1")).toContainText("Appreciation");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://www.arsr.shop/");
  await expect(page.locator(".preview")).toHaveCount(5);
  await expect(page.locator(".journey li")).toHaveCount(5);
  await expect(page.locator(".receipt")).toContainText("₹102.42 paid");
  await expect(page.locator(".dashboard")).toContainText("Net earnings");
  await expect(page.locator("form, input, textarea, .preview button, .preview a")).toHaveCount(0);
  await expect(page.getByText("Find a contributor", { exact: false })).toHaveAttribute(
    "href",
    "https://contributor.arsr.shop",
  );
  for (const link of await page.locator('a[href^="#"]').all()) {
    await expect(page.locator(await link.getAttribute("href"))).toHaveCount(1);
  }
  expect(unexpected).toEqual([]);
});

test("keyboard menu, navigation and legacy links after refresh", async ({ page }) => {
  await page.goto("/");
  const menu = page.locator(".menu summary");
  if (await menu.isVisible()) {
    await menu.focus();
    await page.keyboard.press("Enter");
    await page.keyboard.press("Escape");
    await expect(menu).toBeFocused();
    await expect(page.locator(".menu nav")).toBeHidden();
    await menu.click();
  }
  await page.locator("header nav:visible").getByText("About", { exact: true }).click();
  await expect(page).toHaveURL(/#about$/);
  await expect(page.locator("#about")).toBeInViewport();
  await expect(page.locator(".menu nav")).toBeHidden();
  for (const route of ["about", "how-it-works", "faq"]) {
    await page.goto("/" + route);
    await expect(page).toHaveURL(new RegExp("#" + route + "$"));
    await page.reload();
    await expect(page.locator("#" + route)).toBeInViewport();
  }
});

test("all answers are keyboard accessible", async ({ page }) => {
  await page.goto("/#faq");
  const rows = page.locator("#faq details");
  await expect(rows).toHaveCount(14);
  for (const row of await rows.all()) {
    const toggle = row.locator("summary");
    await toggle.focus();
    await page.keyboard.press("Enter");
    await expect(row.locator("p")).toBeVisible();
    await page.keyboard.press("Space");
    await expect(row.locator("p")).toBeHidden();
  }
});

test("responsive layout and product comparison", async ({ page }, testInfo) => {
  const widths = testInfo.project.name === "mobile" ? [320, 375, 390, 768] : [1024, 1440, 1920];
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  for (const width of widths) {
    await page.setViewportSize({ width, height: 900 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    const desktop = await page.locator(".devices .profile").boundingBox();
    const mobile = await page.locator(".devices .mini").boundingBox();
    expect(desktop.x + desktop.width <= mobile.x || desktop.y + desktop.height <= mobile.y).toBe(true);
    await page.screenshot({ path: "test-results/view-" + width + ".png" });
  }
});

test("policy links, direct navigation and contact details", async ({ page }) => {
  for (const path of ["privacy", "terms", "data-deletion"]) {
    await page.goto("/");
    const link = page.locator('footer a[href="/' + path + '"]');
    const title = await link.innerText();
    await link.click();
    await page.reload();
    await expect(page.locator("h1")).toHaveText(title, { timeout: 2000 });
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://www.arsr.shop/" + path);
    await expect(page.locator("article .contact")).toHaveAttribute("href", "mailto:bharath.kudo@gmail.com");
    await expect(page.locator("article")).toContainText("Hyderabad, Telangana, India");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.locator('footer a[href="/#faq"]').click();
    await expect(page.locator("#faq")).toBeInViewport();
  }
});
