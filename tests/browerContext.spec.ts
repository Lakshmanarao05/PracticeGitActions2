import {test, expect, Page, chromium, firefox, webkit} from "@playwright/test";

test("browser context demo", async ()=>{
const browser = await chromium.launch();
//const browser = await firefox.launch();
const context = await browser.newContext();

//creating 2 pages
const page1 = await context.newPage();
const page2 = await context.newPage();
console.log("Number of pages : ", context.pages().length)
await page1.goto("https://testautomationpractice.blogspot.com/");
await expect(page1).toHaveTitle("Automation Testing Practice");
await page2.goto("https://playwright.dev/");
await expect(page2).toHaveTitle("Fast and reliable end-to-end testing for modern web apps | Playwright")
/* await page1.waitForTimeout(5000);
await page2.waitForTimeout(5000); */
});