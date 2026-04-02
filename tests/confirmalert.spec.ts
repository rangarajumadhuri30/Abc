import{test ,expect} from "@playwright/test";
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
 

})