/*
pre-requisite
install the csv-parse module to read csv file(both csv and fs)
command : npm install csv-parse
*/
import {test, expect, Locator} from '@playwright/test';
import fs from 'fs'
import {parse} from 'csv-parse/sync';

//read data from csv file
const csvPath = 'testdata/data1.csv';
const fileContent = fs.readFileSync(csvPath, 'utf-8'); // for reading whole file content
const records : any[] = parse(fileContent, {columns:true, skip_empty_lines:true}); //read one by one record/row

//main data
test.describe('login data driven test', async ()=>{
    for(const data of records){
        test(`Login test for ${data.email} and ${data.password}`, async ({page}) =>{
            await page.goto('https://demowebshop.tricentis.com/login');
            await page.locator('input#Email').fill(data.email);
            await page.locator('input#Password').fill(data.password);
            await page.locator("input[value='Log in']").click();
            if(data.validity.toLowerCase() === 'valid'){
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
