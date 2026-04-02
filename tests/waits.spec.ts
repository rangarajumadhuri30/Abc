import{test,expect} from "@playwright/test";
test("Waits" , async ({page})=>
{
    await page.goto("https://testautomationpractice.blogspot.com/");
    /*await page.locator('//input[@id="name"]').fill("Madhuuu");
    await page.waitForSelector('//input[@id="name"]');
    await page.goto("https://www.google.com/");
    await page.waitForSelector('//a[contains(text(),"Gmail")]');
    await page.locator('//a[contains(text(),"Gmail")]').click();
    await page.waitForURL("https://workspace.google.com/intl/en-US/gmail/");
    await page.waitForTimeout(3000);
    await page.setDefaultNavigationTimeout(10000);
    await page.waitForLoadState("networkidle");
    await page.setDefaultTimeout(4000);*/
    const data=page.locator('(//h2[@class="title"])[5]');
    await data.waitFor();
    await page.waitForTimeout(3000);
}); 