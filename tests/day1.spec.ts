import {test , expect } from "@playwright/test";
import { title } from "node:process";
test("Launch the application" , async({page})=>
{
    await page.goto("https://www.flipkart.com/mobile-phones-store");
    let title = await page.title();
    console.log("title");
     //await expect (page).toHaveTitle("meanings");
     await page.waitForTimeout(3000);
});