/*
pre-requisite
install the xlsx module to read excel file
command : npm install xlsx
*/
import {test, expect, Locator} from '@playwright/test';
import fs from 'fs'
import * as XSLX from 'xlsx';

//read data from csv file
const excelPath = 'testdata/data.xlsx';
//file -->workbook -->sheets --> rows and columns
const workbook = XSLX.readFile(excelPath);
const sheetNames = workbook.SheetNames[0];
const worksheet = workbook.Sheets[sheetNames];
//convert sheet into json
const loginData : any[] = XSLX.utils.sheet_to_json(worksheet);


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