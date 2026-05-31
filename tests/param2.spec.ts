import {test, expect, Locator} from '@playwright/test';
const loginTestData : string[][] = [
    ['lakshmanarao0506@gmail.com', 'Lakshmanarao@05', 'valid'],
    ['vanisri@gmail.com', 'Vani@123', 'invalid'],
    ['likhith@gmail.com', 'Likhith@3223', 'invalid'],
    ['', '', 'invalid'],
    ];
 
test.describe('login data driven test', async ()=>{
    for(const [email, password, validity] of loginTestData){
        test(`Login test for ${email} and ${password}`, async ({page}) =>{
            await page.goto('https://demowebshop.tricentis.com/login');
            await page.locator('input#Email').fill(email);
            await page.locator('input#Password').fill(password);
            await page.locator("input[value='Log in']").click();
            if(validity.toLowerCase() === 'valid'){
                //Assert logout link is visible - indicates successfully login
                const logout:Locator = page.locator("a[href='/logout']");
                await expect(logout).toBeVisible();
            }
            else{
                    //Assert error message should be visible
                    const message:Locator = page.locator("div.validation-summary-errors");
                    await expect(message).toBeVisible();
                    //Assert user is still on the login page
                    await expect(page).toHaveURL('https://demowebshop.tricentis.com/login');
            }
        
        });
    }
});  

