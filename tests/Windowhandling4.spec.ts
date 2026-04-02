import{test,expect} from "@playwright/test";
test("Window Handling4" ,async({page,context})=>{
    await page.goto("https://www.hyrtutorials.com/p/window-handles-practice.html");
    const [newpage] =await Promise.all([
        page.waitForEvent('popup'),
        page.locator('//button[contains(text(),"Open Multiple Tabs and Windows")]').click()
    ]);
     const pages =page.context().pages();
     const newpages =pages[1];
     var title=await page.title();
     console.log(title);
     var data ="Window Handles Practice - H Y R Tutorials";
     if(title==data)
     {
        console.log("Title correct")
        await newpage.bringToFront();
        await newpage.waitForLoadState();
        //await newpage.evaluate(()=>window.scrollBy(0,1500))
        //await newpage.waitForSelector('//input[@id="firstName"]');
        await newpage.locator('(//button[contains(text(),"Click me")])[1]').click();
        await newpage.waitForTimeout(3000);
        /*const newpages = context.pages();
        console.log("Total pages:" ,newpages.length)
        await newpage.close();*/
     }

});