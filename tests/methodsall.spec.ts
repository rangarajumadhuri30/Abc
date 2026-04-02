import{test ,expect,Locator} from "@playwright/test";
test("Launch the application" ,async({page}) => 
{
    await page.goto("https://www.flipkart.com/mobile-phones-store");
    await page.locator('(//input[@class="nw1UBF v1zwn25"])[1]').fill("Honor");
    var data2 =await page.locator('(//input[@class="nw1UBF v1zwn25"])[1]').inputValue();
    console.log("The data given for searching: "+data2);
    await page.locator('(//button[@class="XFwMiH"])[1]').click();
    await page.waitForTimeout(3000);
    let data =await page.locator('(//a[@class="pIpigb"])[1]').innerText();
    console.log(data);
    let data1 =await page.locator('(//a[@class="pIpigb"])[39]').textContent();
    console.log(data1);
    let data3 =await page.locator('(//img[@src="//static-assets-web.flixcart.com/fk-p-linchpin-web/fk-cp-zion/img/fa_9e47c1.png"])[3]').getAttribute("src");
    console.log(data3);
    var data4 =await page.locator('(//a[@class="pIpigb"])[10]').allInnerTexts();
    console.log(data4);
    var data5 =await page.locator('(//img[@class="UCc1lI"])[41]').allTextContents();
    console.log(data5);
    var title =await page.title();
    console.log(title);
    let demo="title2345";
    if(title==demo)
    {
        console.log('Title is correct');
    }
    else
    {
        console.log('Title is incorrect');
    }
    await page.waitForTimeout(3000);
})