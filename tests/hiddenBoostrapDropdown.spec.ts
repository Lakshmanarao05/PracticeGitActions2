import {test, expect, Locator} from '@playwright/test';
test('Verify boostrap locators', async ({page})=>{
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    //login steps
    await page.locator('input[name="username"]').fill("Admin");
    await page.locator('input[name="password"]').fill("admin123")
    await page.locator('button[type="submit"]').click();
    //click on PIM
    await page.getByText('PIM').click();
    //selecting the job title drop down
    await page.locator('form i').nth(2).click();
    await page.waitForTimeout(5000);
    const jobTitle:Locator = page.locator('div[role="option"]');
    const count:number = await jobTitle.count();
    for(let i=0; i<count; i++){
        //console.log(await jobTitle.nth(i).innerText());
        console.log(await jobTitle.nth(i).textContent());
    }

    for(let i=0; i<count; i++){
        const singleElement:string = await jobTitle.nth(i).innerText();
        if(singleElement === "QA Engineer"){
            await jobTitle.nth(i).click();
            break;
        }
    }
    await page.waitForTimeout(3000);

     
})