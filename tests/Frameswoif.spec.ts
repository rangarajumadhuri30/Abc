import{test,expect} from "@playwright/test";
test("Frames" , async ({page})=>
    
{
    await page.goto("https://www.globalsqa.com/demo-site/frames-and-windows/#iFrame");
   const frame: any | null = page.frame("globalSqa" );
    await frame.locator('//input[@id="s"]').fill("Madhu");
    await page.waitForTimeout(3000);
    //await page.waitForSelector('//input[@id="s"]');

});