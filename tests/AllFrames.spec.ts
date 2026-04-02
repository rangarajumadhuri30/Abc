import{test,expect} from "@playwright/test";
//by scrolling window locating frames
test("Frames" , async ({page})=>
{
    await page.goto("https://www.globalsqa.com/demo-site/frames-and-windows/#iFrame");
     const frame1 = page.frameLocator('iframe[name="globalSqa"]');
    await page.waitForSelector("#s")
    await frame1.locator("#s").fill("Madhuri");
    await page.waitForTimeout(4000);

});

// by using if condition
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
//without using if condition
test("Frames1" , async ({page})=>  
{
    await page.goto("https://www.globalsqa.com/demo-site/frames-and-windows/#iFrame");
    const frame: any | null = page.frame("globalSqa" );
    await frame.locator('//input[@id="s"]').fill("Madhu");
    await page.waitForTimeout(3000);
    //await page.waitForSelector('//input[@id="s"]');
});
//by using foreach loop way-1:
test("Frames2" , async ({page})=>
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
//by using for loop way2:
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
 //by using index
 test("Frames3", async ({ page }) => {
  await page.goto("https://www.globalsqa.com/demo-site/frames-and-windows/#iFrame");
  const frames = page.frames();
  const frame1 = frames[1];
  await frame1.locator('//input[@name="s"]').fill('Madhuri');
  await page.waitForSelector('//input[@name="s"]');
  await page.waitForTimeout(3000);
}); 


