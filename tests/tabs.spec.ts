import {test, expect, chromium} from '@playwright/test';
test('handle tabs', async ()=>{
const browser = await chromium.launch();
const context = await browser.newContext();
const parentPage = await context.newPage();
await parentPage.goto('https://testautomationpractice.blogspot.com/');
/* context.waitForEvent("page");//pending, rejected, full-filled
await parentPage.locator("button:has-text('New Tab')").click();// open new tab */

const [childPage] = await Promise.all([context.waitForEvent("page"), await parentPage.locator("button:has-text('New Tab')").click()]);
//approach1:switching between pages and get the titles
const pages = context.pages();
console.log("Number of pages : ", pages.length);
console.log("Parent page title : ", await pages[0].title());
console.log("Child page title : ", await pages[1].title());
//Approach2:alternative
console.log("Title of the parent : ", await parentPage.title());
console.log("Title of the child : ", await childPage.title());

});