import {test, expect, Locator, Page} from '@playwright/test';
test('authenticated popups', async ({browser}) => {
const context = await browser.newContext({httpCredentials:{username:"admin", password:"admin"}});
const page = await context.newPage();


/* //Approach:1 directly pass login credencial using url which is related selenium
//http://username:password@the-internet.herokuapp.com/basic_auth
//await page.goto('https://the-internet.herokuapp.com/basic_auth')
await page.goto('http://admin:admin@the-internet.herokuapp.com/basic_auth'); //injecting username and password but it is not recommended

await page.waitForLoadState();//wait for page loaded completely
const message:string = await page.locator("div[class='example'] p").innerText();
expect(message).toContain("Congratulations! You must have the proper credentials");
await page.waitForTimeout(5000); */

//Approach2:pass the login credencial using browser context
await page.goto('https://the-internet.herokuapp.com/basic_auth')
await page.waitForLoadState();//wait for page loaded completely
const message:string = await page.locator("div[class='example'] p").innerText();
expect(message).toContain("Congratulations! You must have the proper credentials");
await page.waitForTimeout(5000);

});