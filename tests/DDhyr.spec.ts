import{test,expect} from "@playwright/test";
test("DropDown by HYR tutorials" , async ({page})=>
{
    await page.goto("https://www.hyrtutorials.com/p/frames-practice.html");
    await page.evaluate(()=>window.scrollBy(0,1500));
    const frame3=page.frameLocator("#frm3");

    //await page.evaluate(()=>window.scrollBy(0,800));
    const frame2 =frame3.frameLocator("#frm2");

    //await page.waitForSelector("#frm2");
    await page.evaluate(()=>window.scrollBy(0,1500));
    await frame2.locator("#firstName").fill("Madhuri");
    //await page.waitForSelector("#firstName");
    await frame2.locator("#lastName").fill("Rangaraju");
    //await page.waitForSelector('#lastName');
    await page.waitForTimeout(3000);
    await page.locator('//input[@class="frmTextBox"]').fill("HYR Tutorials");
    await page.waitForTimeout(10000); 
});