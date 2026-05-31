import {test, expect, Locator} from "@playwright/test";
test('Verify multi select drop down', async ({page}) =>{
await page.goto('https://testautomationpractice.blogspot.com/');
//select option from the drop down
//await page.locator('#colors').selectOption(['Red', 'Blue', 'Green']);
//await page.locator('#colors').selectOption(['red', 'white', 'green']);
//await page.locator('#colors').selectOption([{label:"Red"}, {label :"White"}, {label:"Green"}]);
await page.locator('#colors').selectOption([{index:1}, {index :4}, {index:3}]);
const count:Locator = page.locator('#colors option')
await expect(count).toHaveCount(7);
const numberOfColors:string[] = (await (page.locator('#colors option').allTextContents())).map(index => index.trim())
console.log(numberOfColors);
expect(numberOfColors).toContain("Red");

await page.waitForTimeout(5000);
});