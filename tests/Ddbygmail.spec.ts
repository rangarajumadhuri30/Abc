import{test,expect} from "@playwright/test";
test("Dropdown by Gmail" , async ({page})=>
{
    await page.goto("https://accounts.google.com/v3/signin/identifier?continue=https%3A%2F%2Fmail.google.com%2Fmail%2F&dsh=S623689725%3A1773244634913538&ifkv=ASfE1-rXlY3_AQxnK_nAWW6tadELhE8TRLOwPKVPT2sBKQXKYQ42mLWs6C5HSR-tPWY9Gu_7xo08BA&rip=1&sacu=1&service=mail&flowName=GlifWebSignIn&flowEntry=ServiceLogin");
    //await page.locator('//span[contains(text(),"Sign in")]').click();
    await page.locator('//div[@class="VfPpkd-aPP78e"]').click();
    const gmail =page.locator('//div[@class="VfPpkd-aPP78e"]/following::ul/li');
    const count=await gmail.count();
    console.log("Total languages:",count);
    for(let i=0;i<count;i++)
    {
        const text=await gmail.nth(i).textContent();
        console.log(text);
        if(text?.trim()==="తెలుగు")
        {
            await gmail.nth(i).click();
            await page.waitForTimeout(10000);
            break;
        }
    }
});