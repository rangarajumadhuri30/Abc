import{test,expect} from "@playwright/test";
test("Frames" , async ({page})=>
{
    await page.goto("https://www.globalsqa.com/demo-site/frames-and-windows/#iFrame");
    page.frames().forEach(frame1=>
    {
        console.log(frame1.url());
        var data =frame1.url();
        {
          if(data.includes("https://www.globalsqa.com/trainings/"))
          {
           frame1.locator('//input[@name="s"]').fill("Madhuriii");
          }
        }
    });
    await page.waitForTimeout(3000)
});