import {test, expect, Locator} from '@playwright/test';
import fs from 'fs';

//read data from json file
const jsonpath = 'testdata/data.json';
const loginData:any = JSON.parse(fs.readFileSync(jsonpath,'utf-8'));

//main data
test.describe('login data driven test', async ()=>{
    for(const {email, password, validity} of loginData){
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

