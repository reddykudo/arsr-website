import { test, expect } from "@playwright/test";

test("read-only website and mobile navigation", async ({page}) => {
  const unexpected = [];
  page.on("request", request => {
    if (request.method() !== "GET" || ["xhr","fetch"].includes(request.resourceType())) unexpected.push(request.url());
  });
  await page.goto("/");
  await expect(page.locator("h1")).toHaveText("Show your appreciation");
  await page.getByText("About", {exact:true}).click();
  await expect(page.locator("main")).toContainText("voluntary");
  await page.locator("nav").getByText("How it works").click();
  await expect(page.locator("main a")).toHaveAttribute("href","https://contributor.arsr.shop");
  await page.getByText("FAQ").click();
  await expect(page.locator("main")).toContainText("anonymous");
  for (const path of ["/", "/how-it-works", "/faq", "/about"]) {
    await page.goto(path);
    await page.reload();
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.locator("h1")).not.toHaveText("Page not found");
    expect(await page.evaluate(() => document.body.scrollWidth <= innerWidth)).toBe(true);
  }
  expect(unexpected).toEqual([]);
});
