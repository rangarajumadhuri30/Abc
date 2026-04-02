import{test ,expect} from "@playwright/test"
test("FrameNames" ,async({page})=>
{
    await page.goto("https://www.globalsqa.com/demo-site/frames-and-windows/#iFrame");
    const frame1 =page.frame("globalSqa");
    if(frame1)
    {
    await page.waitForSelector('//input[@id="s"]');
    await frame1.locator('//input[@id="s"]').fill("Amazon");
    }
    await page.waitForTimeout(2000);
})