import { test, expect } from "@playwright/test";

test("Frames Index", async ({ page }) => {
  await page.goto("https://www.globalsqa.com/demo-site/frames-and-windows/#iFrame");
  const frames = page.frames();
  const frame1 = frames[1];
  await frame1.locator('//input[@name="s"]').fill('Madhuri');
  //await page.waitForSelector('//input[@name="s"]');
  await page.waitForTimeout(3000);
});