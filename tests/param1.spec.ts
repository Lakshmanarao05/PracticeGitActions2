import {test, expect, Locator} from '@playwright/test';

//testdata
const searchItems:string[] = ['Laptop', 'Gift Card', 'Smartphone', 'Monitor'];
//using for-of loop
/* for(const item of searchItems){
test(`Search test for ${item}`, async ({page}) => {
    await page.goto('https://demowebshop.tricentis.com/');
    await page.locator("input[name='q']").fill(item);
    await page.locator("input[value='Search']").click();
    await expect.soft(page.locator('h2 a').nth(0)).toContainText(item)
});
} */
// using forEach loop
/* searchItems.forEach((item) =>{
    test(`Search test for ${item}`, async ({page}) => {
        await page.goto('https://demowebshop.tricentis.com/');
        await page.locator("input[name='q']").fill(item);
        await page.locator("input[value='Search']").click();
        await expect.soft(page.locator('h2 a').nth(0)).toContainText(item)
    });
}); */
//describe block
test.describe("searching items", async()=>{
    searchItems.forEach((item) =>{
    test(`Search test for ${item}`, async ({page}) => {
        await page.goto('https://demowebshop.tricentis.com/');
        await page.locator("input[name='q']").fill(item);
        await page.locator("input[value='Search']").click();
        await expect.soft(page.locator('h2 a').nth(0)).toContainText(item)
    });
});

})