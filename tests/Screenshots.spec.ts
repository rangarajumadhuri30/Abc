import{test,expect} from "@playwright/test";
test("Screenshots" ,async({page})=>
{
    await page.goto("https://www.hyrtutorials.com/p/basic-controls.html");
    /*await page.screenshot({path:'screenshot.png',fullPage:true});
    const element =await page.locator('(//h1[contains(text(), "Basic Controls")])[1]');
    await element.screenshot({path:'elementscreenshot.png'});*/
     const element =await page.locator('//img[@alt="HYR"]');
     await page.screenshot({path:'visiblescreenshot.png'});
});
