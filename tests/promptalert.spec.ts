import{test ,expect} from "@playwright/test";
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
        
    
    
    
    })