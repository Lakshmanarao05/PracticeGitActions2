import {test, expect, Locator} from '@playwright/test';
test('screenshot demo', async ({page}) =>{
await page.goto('https://demowebshop.tricentis.com/');
const timestamp = Date.now();
//screenshot of 1st page
//await page.screenshot({path:'screenshots/'+'homepage'+timestamp+'.png'});
//screenshot of full page
//await page.screenshot({path:'screenshots/'+'fullpage'+timestamp+'.png',fullPage:true});
//await page.locator("div[class='product-grid home-page-product-grid']").screenshot({path:'screenshots/'+'featuredProducts'+timestamp+'.png'});
});