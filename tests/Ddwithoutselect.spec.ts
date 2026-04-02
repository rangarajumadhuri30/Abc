import{test ,expect} from "@playwright/test";
test("Dropdown without using Select" ,async({page})=>
{
    await page.goto("https://practice.expandtesting.com/");
    await page.locator('//a[@id="examples-dropdown"]').click();
    const dp=page.locator('//a[@id="examples-dropdown"]/following::ul');
    const count =await dp.count();
    console.log(count);
    for(let i=0;i<count;i++)
    {
        const text=await dp.nth(i).textContent();
        console.log(text);
        if(text?.trim()==="Reports")
        {
            await dp.nth(i).click();
            await page.waitForTimeout(3000);
            break;
        }
    }
});