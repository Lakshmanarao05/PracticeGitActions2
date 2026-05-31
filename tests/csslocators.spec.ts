import {test, expect, Locator} from '@playwright/test';
//tag#id
test('Verify css locators', async ({page}) =>{
await page.goto('https://demowebshop.tricentis.com/');
// await expect(page.locator('input#small-searchterms')).toBeVisible();
// await page.locator('input#small-searchterms').fill('T-shirt');

//tag.class

//await expect(page.locator('input.search-box-text')).toBeVisible();
//await page.locator('input.search-box-text').fill('T-shirt');
//await page.locator('.search-box-text').fill('T-shirt');

//tag with attribute

// await page.locator("input[value='Search store']").fill('T-shirt')
//await page.locator("[value='Search store']").fill('T-shirt')

//tag with class and attribute

await page.locator('input.search-box-text[value="Search store"]').fill('T-shirt');
await page.waitForTimeout(5000);
});