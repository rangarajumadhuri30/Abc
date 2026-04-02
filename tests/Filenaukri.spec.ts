import{test ,expect} from "@playwright/test";
import { asyncWrapProviders } from "node:async_hooks";
test("Fileupload Naukri" ,async({page})=>
{
    await page.goto("https://www.naukri.com/nlogin/login?URL=https://www.naukri.com/mnjuser/homepage");
    //await page.locator('//span[contains(text(),"Sign in with Google")]').click();
    await page.locator('//input[@id="usernameField"]').fill("rangarajumadhuri30@gmail.com");
    await page.locator('//input[@id="passwordField"]').fill("Pikachu@30");
    await page.locator('(//button[contains(text(),"Login")])[1]').click();
    await page.locator('//a[@href="/mnjuser/profile"]').click();
    //await page.locator('//span[contains(text(),"Upload resume")]').click();
    await page.waitForTimeout(10000);
    //const StatusText=await page.locator('//div[contains(text(),"Already have a resume? ")]').textContent();
    //expect(StatusText).toContain("Doddipalli Swathi Resume.pdf");
    //await page.waitForTimeout(10000);
});
   