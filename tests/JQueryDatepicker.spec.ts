import {test, expect, Locator, Page} from '@playwright/test';
async function selectDate(targetYear:string, targetMonth:string, targetDate:string, page:Page, isFuture:boolean){
    while(true){
        const currentMonth : string | null = await page.locator('.ui-datepicker-month').textContent();
        const currentYear : string | null = await page.locator('.ui-datepicker-year').textContent();
        if(currentMonth === targetMonth && currentYear === targetYear){
            console.log("Targeted date and datepicker date is mathed")
            break;
        }
        if(isFuture){
        await page.locator('a[title="Next"]').click();//future date
        }
        else{
        await page.locator('a[title="Prev"]').click(); //past date
        }
    }
    //using date locator
    const allDates:Locator[] = await page.locator('.ui-datepicker-calendar td').all();
    for(let dt of allDates){
        const dateText = await dt.innerText();
        if(dateText === targetDate){
            await dt.click();
            break;
        }
    }

    }

test("JQuery date picker", async ({page})=>{
await page.goto('https://testautomationpractice.blogspot.com/');
const dateInput:Locator = page.locator('#datepicker');
//await expect(dateInput).toBeVisible()
//await dateInput.fill('06/06/2026'); //Approach-1
//Approach-2 using datepicker
await dateInput.click()
//past targeted date
/* const year = '2027';
const month = 'June';
const date = '16';
selectDate(year, month, date, page, true);
const expectedDate:string = "06/16/2027"; */

//future targeted date
const year = '2024';
const month = 'March';
const date = '30';
selectDate(year, month, date, page, false);
const expectedDate:string = "03/30/2024";
await expect(dateInput).toHaveValue(expectedDate);
await page.waitForTimeout(2000);
});