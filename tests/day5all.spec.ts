import{test ,expect,Locator} from "@playwright/test";
test("Launch the application" , async({page}) =>
{
await page.goto("https://www.flipkart.com/");


await page.locator('(//span[@class="v1zwn27"])[1]').click();

await page.locator('//input[@class="c3Bd2c yXUQVt"]').fill("9666317905");
await page.locator("(//img[@alt='Image'])[6]").click();


await page.waitForTimeout(3000);








})