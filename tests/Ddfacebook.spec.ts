import{test,expect} from "@playwright/test";
test("Dropdown by Facebook" , async ({page})=>
{
    await page.goto("https://www.facebook.com/login.php/");
    await page.locator('//a[contains(text(),"More languages…")]').click();
    await page.locator('//div[contains(text(),"All languages")]').click();
    const fb= page.locator('//div[@class="x78zum5 xdt5ytf xzueoph xjkvuk6 x1iorvi4 xo8hq16"]/span/span/div');
    //await page.evaluate(()=>window.scrollBy(0,1500));
    const count=await fb.count();
    console.log("Total Languages:",count);
    for(let i=0; i<count; i++)
    {
        const text=await fb.nth(i).textContent();
        console.log(text);
        if(text?.trim()==="తెలుగు")
        {
            await fb.nth(i).click();
            break;
        }
    }
     await page.waitForTimeout(10000);

});
    