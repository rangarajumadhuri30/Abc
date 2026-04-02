import{test,expect} from "@playwright/test";
import { promises } from "node:dns";
test("New Window" , async ({page})=>
{
    await page.goto("https://www.globalsqa.com/demo-site/frames-and-windows/#Open%20New%20Window");
    await page.locator('(//li[@class="resp-tab-item"])[1]').click();
    const [newpage] =await Promise.all([
        page.waitForEvent('popup'),
        page.locator('(//a[contains(text(),"Click Here")])[2]').click()
    ]);
    await newpage.waitForLoadState();
    await newpage.waitForTimeout(2000);
    var url =await newpage.url();
    console.log(url);
    await expect(page).toHaveURL("https://www.globalsqa.com/demo-site/frames-and-windows/#Open%20New%20Window");
    await newpage.waitForTimeout(3000);
});