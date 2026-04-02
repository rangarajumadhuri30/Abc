import{test ,expect} from "@playwright/test";
//Simple Alert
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
});
//Confirmation Alert
test("ConfirmationAlert" ,async({page})=>
    {
        await page.on('dialog', async confirmAlert =>
            {
            console.log(confirmAlert.message());
            await confirmAlert.dismiss();
            var data =await page.locator('//div[@id="output"]').innerText();
            console.log(data);
         })
         await page.goto("https://www.hyrtutorials.com/p/alertsdemo.html");
         await page.locator('//button[@id="confirmBox"]').click();
});
//Prompt Alert
test("PromptAlerts" ,async ({page}) => 
    {
    await page.on("dialog", async promptalert =>
        {
            console.log(promptalert.message());
            await promptalert.accept("Madhuri");
            var data =await page.locator('//div[@id="output"]').innerText();
            console.log(data);
        })
        await page.goto("https://www.hyrtutorials.com/p/alertsdemo.html");
        await page.locator('//button[@id="promptBox"]').click();
        await page.waitForTimeout(3000);
});
        
    