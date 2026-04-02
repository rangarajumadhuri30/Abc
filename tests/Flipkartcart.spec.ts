import{test ,expect} from "@playwright/test";
test("Flipkart Add To Cart" ,async({page})=>
{
    await page.goto("https://www.flipkart.com/");
    await page.locator('//span[@class="b3wTlE"]').click();
    await page.locator('(//input[@class="nw1UBF v1zwn25"])[1]').fill("kurta");
    await page.keyboard.press("Enter");
    await page.locator('(//div[@class="p0C73x"])[1]').click();
     const [newpage] =await Promise.all([
        page.waitForEvent('popup'),
        page.locator('(//img[@class="MZeksS"])[1]').click()
]);
    await newpage.locator('(//div[@class="_1psv1zeb9 _1psv1ze0 _1o6mltljl _1o6mltleo _1o6mltl4u _1o6mltl9r _7dzyg24u"])[1]').click();
    await newpage.locator('(//div[@class="grid-formation grid-column-2"])[3]').click();
    await newpage.waitForSelector('(//div[@class="grid-formation grid-column-2"])[3]');
    await newpage.locator('//div[contains(text(),"Add to cart")]').click();
    await newpage.waitForTimeout(2000);
    await newpage.locator('//span[contains(text(),"Cart")]').click();
    //await newpage.locator('//span[@class="m2YAMv"]').click();
    await expect(newpage).toHaveURL(/viewcart/)
    await newpage.waitForTimeout(3000);
});