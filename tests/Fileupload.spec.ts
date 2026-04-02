import{test,expect} from "@playwright/test";
test("Fileuploaded" , async ({page})=>
{
    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.locator('//input[@id="singleFileInput"]').click();
    await page.setInputFiles('//input[@id="singleFileInput"]',"C://Project_Automation//tests//testdata//DIGITAL-LOGICS PPT2.pptx");
    //await page.waitForTimeout(10000);

    await page.locator('//button[contains(text(),"Upload Single File")]').click();
    await page.waitForTimeout(10000);
    await page.locator('//div/p[@id="singleFileStatus"]').waitFor({state:'visible'});
    const StatusText=await page.locator('//div/p[@id="singleFileStatus"]').textContent();
    expect(StatusText).toContain('Single file selected: DIGITAL-LOGICS PPT2.pptx, Size: 1833457 bytes, Type: application/vnd.openxmlformats-officedocument.presentationml.presentation');
    await page.waitForTimeout(10000);
});