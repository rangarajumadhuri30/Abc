import{test,expect} from "@playwright/test";
test("Assertions" ,async({page})=>
{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    //await expect(page).toHaveTitle("OrangeHRM");
    //await expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    //await expect(page.locator('//p[contains(.,"Forgot your password?")]')).toBeVisible();
    //await expect(page.locator('//p[contains(.,"Forgot your password?")]')).toHaveText("Forgot your password?");
    //await expect(page.locator('//p[contains(.,"Forgot your password?")]')).toContainText("Forgot your");
    //await expect(page.locator('//p[contains(.,"Forgot your password?")]')).toBeEnabled();
    //await expect(page.locator('//input[@name="_token"]')).toHaveValue('_token');
    await expect(page.locator(''))
    await page.waitForTimeout(3000);
});