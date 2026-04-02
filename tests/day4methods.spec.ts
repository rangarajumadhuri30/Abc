import { test ,expect ,Locator } from "@playwright/test";
test("Comparing Methods" ,async ({page}) =>

{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    await page.locator('//input[@name="username"]').fill("admin")
    await page.locator('//input[@name="password"]').fill("admin1234")
    await page.locator('//button[@type="submit"]').click()
    let demo = await page.locator("//p[@class ='oxd-text oxd-text--p oxd-alert-content-text']").innerText();
    console.log(demo);
    await page.waitForTimeout(3000)
})


