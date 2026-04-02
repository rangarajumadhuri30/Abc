import{test,expect} from "@playwright/test";
test("Window Handling3" ,async({page,context})=>{
    await page.goto("https://www.hyrtutorials.com/p/window-handles-practice.html");
     const [newpage] =await Promise.all([
        page.waitForEvent('popup'),
        page.locator('(//button[contains(text(),"Open Multiple Tabs")])[1]').click()
     ])
     const pages =page.context().pages();
     const childwin =pages[1];
     await childwin.bringToFront();
     await childwin.waitForLoadState();
     await childwin.evaluate(()=>window.scrollBy(0,1500))
     await childwin.waitForSelector('//input[@id="firstName"]');
     await childwin.locator('//input[@id="firstName"]').fill("Madhuriii");
     await childwin.waitForTimeout(3000);
     const newpages = context.pages();
     console.log("Total pages:" ,newpages.length)
     await childwin.close();
});