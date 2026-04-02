import{ test , expect ,Locator} from "@playwright/test";
test ("verify the playwright locators" , async({page}) =>
{
 await page.goto("https://demo.nopcommerce.com/");
 
})