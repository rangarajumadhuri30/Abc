import { test, expect } from "@playwright/test";
test("Multi Dropdowns", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.evaluate(()=> window.scrollBy(0,800));
   // await page.selectOption("#colors",['red' ,'blue' ,'green' ]);
    await page.locator("#colors").selectOption(['red','blue','green']);
    await page.waitForTimeout(3000);
});