import {test, expect, Locator} from '@playwright/test';
test("Verify chrome CPU load in dynamic table", async ({page}) =>{
await page.goto("https://practice.expandtesting.com/dynamic-table");
const table:Locator = page.locator('table.table.table-striped tbody');
await expect(table).toBeVisible()
//Step1 : For Chrome process get value of CPU load.
const eachRowData:Locator[] = await table.locator('tr').all();
expect(eachRowData).toHaveLength(4)
let cpuLoad ='';
for(const rowData of eachRowData){
/* const data:string[] = await rowData.locator('td').allInnerTexts();
const browerRow : string = data[0];
const CPUData : string = data[3];
if(browerRow ==="Chrome"){
console.log(`${browerRow} - ${CPUData}`);
} */
const processName:string = await rowData.locator('td').nth(0).innerText();
if(processName === "Chrome"){
     //cpuLoad = await rowData.locator("td:has-text('%')").innerText(); // CSS text
     cpuLoad = await rowData.locator("td",{hasText:'%'}).innerText(); //playwright text
     console.log("CPU Load : ", cpuLoad);
     break;
}
}
//Step2 : Compare it with value in the yellow label.
const yellowBox : string = await page.locator('p#chrome-cpu').innerText();
console.log("Yellow Box value : ",yellowBox);
expect(yellowBox).toContain(cpuLoad);


await page.waitForTimeout(5000);


});