import { expect, test } from "@playwright/test";

test("homepage loads with core content", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveTitle(/Client Workflow Test/);
  await expect(
    page.getByRole("heading", { name: /website workflow is becoming production-ready/i }),
  ).toBeVisible();
  await expect(page.getByRole("link", { name: /review deployment/i })).toBeVisible();
  await expect.poll(() => page.evaluate(() => window.__workflowTestReady)).toBe(true);
});

test("important SEO and deployment assets are available", async ({ page, request }) => {
  await page.goto("/");

  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /production/i);

  const robots = await request.get("/robots.txt");
  expect(robots.ok()).toBeTruthy();

  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBeTruthy();

  const favicon = await request.get("/favicon.svg");
  expect(favicon.ok()).toBeTruthy();
});
