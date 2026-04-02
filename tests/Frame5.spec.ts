import { test, expect } from "@playwright/test";

test("Frame5", async ({ page }) => {

    // Open HYR tutorial frames page
    await page.goto("https://www.hyrtutorials.com/p/frames-practice.html");

    // Switch to Frame3
    const frame3 = page.frameLocator("#frame3");

    // Inside Frame3 switch to Frame2
    const frame2 = frame3.frameLocator("#frame2");

    // Fill First Name and Last Name
    await frame2.locator("#firstName").fill("Madhuri");
    await frame2.locator("#lastName").fill("Rangaraju");

    // Come back to main page and fill text field
    await page.locator("#name").fill("Playwright Frames");

    await page.waitForTimeout(3000);

});