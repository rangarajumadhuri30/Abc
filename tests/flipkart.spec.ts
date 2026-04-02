import{test,expect} from "@playwright/test"
test("Flipkart Application",async({page})=>
{
    await page.goto("https://www.flipkart.com/mobile-phones-store");
    await page.locator('(//input[@name="q"])[1]').fill("Samsung")

await page.waitForTimeout(3000);



});
