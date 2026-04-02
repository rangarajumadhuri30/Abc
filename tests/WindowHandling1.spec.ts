import{test,expect} from "@playwright/test";
test("Window Handling" ,async({page,context})=>{
    await page.goto("https://www.hyrtutorials.com/p/window-handles-practice.html");
    const [newpage] =await Promise.all([
        page.waitForEvent('popup'),
        page.locator('//button[@id="newTabBtn"]').click()
    ]);
    await newpage.waitForLoadState();
    newpage.on('dialog',async alert=>
    {
    console.log(alert.message());
    await alert.message();
    await newpage.waitForTimeout(3000);
    await alert.accept();
    });
    await newpage.locator('//button[@id="alertBox"]').click();
    const newpages = context.pages();
    console.log("Total pages:" ,newpages.length)
    await newpage.waitForTimeout(3000);
});