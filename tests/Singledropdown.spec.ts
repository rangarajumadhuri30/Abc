import{test ,expect, Locator} from "@playwright/test";
//DropDown by using single value
test("Single DropDowns" ,async({page})=>
{
    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.evaluate(()=> window.scrollBy(0,800));
    /*await page.locator('//select[@id="country"]').selectOption("usa");
      await page.selectOption('//select[@id="country"]','usa');
     const element:Locator=page.locator('//select[@id="country"]')
     await element.selectOption("usa");
    await page.waitForTimeout(3000);*/
//By using Label value
    /*await page.locator('//select[@id="country"]').selectOption({label="Canada"});
    await page.selectOption('//select[@id="country"]',{label:"Canada"});
    const element:Locator=page.locator('//select[@id="country"]')
     await element.selectOption({label:"Canada"});
    await page.waitForTimeout(3000);*/
//By using Index value   
    /*await page.locator('//select[@id="country"]').selectOption({index:2});
    await page.selectOption('//select[@id="country"]',{index:3});*/
    const element:Locator=page.locator('//select[@id="country"]')
    await element.selectOption({index:1});
    await page.waitForTimeout(3000);
});