import{test,expect} from "@playwright/test";
test("Alert Methods" ,async({page})=>
{
    /*await page.goto("https://www.hyrtutorials.com/p/alertsdemo.html");*/
    await page.on('dialog',async simplealert =>
    {
        console.log(simplealert.message());
        await simplealert.accept();
        var demo =await page.locator('//div[@id="output"]').innerText();
        console.log(demo);
    })
    await page.goto("https://www.hyrtutorials.com/p/alertsdemo.html");
    await page.locator('//button[@id="alertBox"]').click();
})