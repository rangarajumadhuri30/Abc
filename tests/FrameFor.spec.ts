import{test,expect} from "@playwright/test";
test("Alert Methods" ,async({page})=>
{
    await page.goto("https://www.globalsqa.com/demo-site/frames-and-windows/#iFrame");
    const frames =await page.frames();
    {
        for(const frame of frames)
        {
            var data=frame.url();
            {
                if(data.includes("https://www.globalsqa.com/trainings/"))
                    await frame.locator('//input[@name="s"]').fill("Madhuriii");
 
            }
        }
    }
    await page.waitForTimeout(3000);
    await page.waitForSelector('//input[@name="s"]');
 });