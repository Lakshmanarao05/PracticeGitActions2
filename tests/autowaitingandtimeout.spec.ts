import {test, expect, Locator} from '@playwright/test';
test('auto waiting and timeout', async ({page}) => {
test.setTimeout(60000) //60sec
//test.slow(); //triple the default timeout i.e 90sec(default is 30sec)
await page.goto('https://demowebshop.tricentis.com/');
await expect(page).toHaveTitle('Demo Web Shop');
await expect(page.locator('#small-searchterms')).toHaveValue('Search store',{timeout : 60000});//timeout
await expect(page.locator('.topic-html-content-header')).toHaveText('Welcome to our store', {timeout : 60000});
await page.locator('#small-searchterms').fill("Laptop",{force : true})//autowaiting



})