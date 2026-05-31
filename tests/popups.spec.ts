import {test, expect, Page} from '@playwright/test';
test('handle popups', async ({browser}) => {
const context = await browser.newContext();
const page = await context.newPage();
await page.goto('https://testautomationpractice.blogspot.com/')

await Promise.all([page.waitForEvent("popup"), await page.locator('#PopUp').click()]);
const allPopupWindows = context.pages()
console.log("Number of windows : ",allPopupWindows.length);
console.log(allPopupWindows[0].url()); // url of main page
console.log(allPopupWindows[1].url()); // popup1
//console.log(allPopupWindows[2].url()); // popup2
for(const pw of allPopupWindows){
    const title = await pw.title();
    if(title.includes('Playwright')){
        await pw.locator('.getStarted_Sjon').click();
        //we can perform any action before closing
        await pw.close();
    }
}
    await page.waitForTimeout(5000);
});