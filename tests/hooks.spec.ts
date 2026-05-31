import {test, expect, Page} from "@playwright/test";

let page : Page;
test.beforeAll('Before All', async ({browser})=>{
    page = await browser.newPage();
    await page.goto('https://www.demoblaze.com/index.html')
});

test.beforeEach('Login the app', async ()=>{
    await page.locator('#login2').click();
    await page.locator("#loginusername").fill('admin');
    await page.locator("#loginpassword").fill('admin');
    await page.locator("button[onclick='logIn()']").click();
    page.waitForTimeout(3000);
});

test.afterEach('Log out the app', async()=>{
await page.locator('#logout2').click();
});

test.afterAll("logout the app", async() =>{
    await page.close();
});

test.describe("mygroup", async()=>{
    test('No of Proucts', async ()=>{
        const products = page.locator('#tbodyid .hrefch');
        const count = await products.count()
        console.log("No of product : ", count);
        await expect(products).toHaveCount(9);
    });

    test('Add to cart', async () => {
        await page.locator("text='Samsung galaxy s6'").click();
        //handle alert before click
        page.once('dialog', async (dialog)=>{
        expect(dialog.message()).toContain('Product added');
        await dialog.accept();
    });
        await page.locator(".btn.btn-success.btn-lg").click();
    });
});




