import {test , expect} from "@playwright/test";
test ("xpath demo in playwright" , async({page}) =>
{
    await page.goto("https://demowebshop.tricentis.com/");

     /*page.locator("//img [@ alt='Tricentis Demo Web Shop']");
    await page.fill('//input[@id="newsletter-email"] ', 'Madhuri');
    await page.locator('//input[@id="newsletter-subscribe-button"]') .click();*/
    let laptop = page.locator("//h2/a[contains(text(),'14.1-inch Laptop')]");
    const laptopabc = await laptop.allInnerTexts();
    for(const Key of laptopabc)
    {
        console.log(Key);
    }
await laptop.click();
await page.waitForTimeout(6000);
})