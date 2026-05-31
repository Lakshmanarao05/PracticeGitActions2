import {test, expect} from "@playwright/test";

test.beforeEach("Lunching app", async ({page}) =>{
await page.goto('https://demowebshop.tricentis.com/login');
});

test('verify logo test', async ({page}) =>{
await expect(page.getByAltText('Tricentis Demo Web Shop')).toBeVisible();
});

test('verify title test', async ({page}) =>{
expect(await page.title()).toContain('Demo Web Shop. Login');
});

test('verify search test', async ({page}) =>{
await page.locator('#small-searchterms').fill('Laptop');
await page.locator("input[value='Search']").click()
await expect(page.locator('h2 a').nth(0)).toContainText('Laptop', {ignoreCase:true})
});
