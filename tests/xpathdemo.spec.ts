import {test, expect, Locator} from '@playwright/test';
test("absolute xpath demo", async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");
    const absolutePath:Locator = page.locator("xpath=/html/body/div[4]/div/div/div/a/img")
    await expect(absolutePath).toBeVisible();

})
test("relative xpath demo ", async ({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");
    const relativePath:Locator = page.locator("//img[@alt='Tricentis Demo Web Shop']");
    await expect(relativePath).toBeVisible();
   
});