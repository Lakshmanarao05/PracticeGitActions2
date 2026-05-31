import {test, expect, Locator} from '@playwright/test';
test('Verify read data from all the pages', async ({page}) => {
await page.goto("https://datatables.net/examples/basic_init/zero_configuration.html");
//read single(1st page) data
/* const rows : Locator[] = await page.locator("#example tbody tr").all();
for(let row of rows){
    console.log(await row.innerText()); */

//read all pages data
let hasmorepages = true;
while(hasmorepages){
const rows : Locator[] = await page.locator("#example tbody tr").all();
for(let row of rows){
    console.log(await row.innerText());
}
//button[aria-label="Next"]  or button[aria-controls="example"]:has-text('›') or button[aria-controls="example"]:nth-child(9)
const nexButton:Locator = page.locator('button[aria-label="Next"]');
const isDisabled : string | null = await nexButton.getAttribute('class') //dt-paging-button disabled next
if(isDisabled?.includes('disabled')){
    hasmorepages = false;
}
else{
    await nexButton.click();
}
}
});

test('verify number of rows in a page', async ({page}) => {
await page.goto("https://datatables.net/examples/basic_init/zero_configuration.html");
const dropdown = page.locator('select.dt-input');
await dropdown.selectOption({label:'25'});
const rows25:Locator[] =await page.locator('table#example tbody tr').all()
expect(rows25.length).toBe(25);//approach-1
const rows2:Locator = page.locator('table#example tbody tr');
await expect(rows2).toHaveCount(25);//approach-2

});

test.only('search element among all pages', async ({page}) => {
await page.goto("https://datatables.net/examples/basic_init/zero_configuration.html");
const search = await page.locator('#dt-search-0').fill('Thor Walton');
const rows:Locator[] = await page.locator('table#example tbody tr').all();

if(rows.length>=1){
    let matchfound = false;
    for(let row of rows){
        const person = await row.innerText();
        if(person.includes('Thor Walton')){
            console.log(person);
            matchfound = true;
            break

        }
    }
    //expect(matchfound).toBe(true);
    expect(matchfound).toBeTruthy();
}
else{
    console.log("No rows are found with search text")
}

});