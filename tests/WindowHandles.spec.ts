import{test,expect} from "@playwright/test";
test("Window Handling" ,async({page})=>{
    await page.goto("https://www.hyrtutorials.com/p/window-handles-practice.html");
    const [newpage] =await Promise.all([
        page.waitForEvent('popup'),
        page.locator('//button[@id="newWindowBtn"]').click()
    ]);
    await newpage.waitForLoadState();
    const title =await newpage.title();
    console.log(title);
    newpage.evaluate(()=>window.scrollBy(0,1500))
    await newpage.waitForSelector('//input[@id="firstName"]');
    await newpage.locator('//input[@id="firstName"]').fill("Madhuriii");
    await newpage.waitForTimeout(3000);
    await newpage.close();
});
