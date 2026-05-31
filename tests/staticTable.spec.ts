import {test, expect, Locator} from '@playwright/test';
test('static web table', async ({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/');
    const totalTable:Locator = page.locator('table[name="BookTable"] tbody');
    const tableRows : Locator = totalTable.locator('tr');
    const count:number = await tableRows.count();
    console.log("Rows count : ",count);
    expect(count).toBe(7) //approach1
    await expect(tableRows).toHaveCount(7);
   /*  const tableLocators : Locator[] = await totalTable.all();
    for(let values of tableLocators){
        console.log(await values.innerText())
    } */
   await expect(totalTable).toBeVisible()

   //count the no of headers/columns
   const tableColumns:Locator = tableRows.locator('th');
   await expect(tableColumns).toHaveCount(4);
   const columnsCount:number = await tableColumns.count()
   expect(columnsCount).toBe(4);
   console.log("Column count : ",columnsCount);
    const secondRowCells : Locator =tableRows.nth(2).locator('td');
    const secondRowText:string[] = await secondRowCells.allInnerTexts();
    console.log("2nd row data : ", secondRowText);
    await expect(secondRowCells).toHaveText([ 'Learn Java', 'Mukesh', 'Java', '500' ]);
    // only row data not headings

    /* const allElementsOflocator : Locator = tableRows.locator('td')
    const allElementsOfRows:String[] = await allElementsOflocator.allInnerTexts();
    console.log("All elements of rows : ", allElementsOfRows) */
    //read all daata from the table
    console.log('***********Using all() ************')
   /*  const allRowData:Locator[] = await tableRows.all();
    for(let row of allRowData.slice(1)){
        const cols = await row.locator('td').allInnerTexts();
        console.log(cols.join('\t'));
    } */
    const mukeshBook:string[] = [];
    const allRowData:Locator[] = await tableRows.all();
    for(let row of allRowData.slice(1)){
        const cols = await row.locator('td').allInnerTexts();
        const book = cols[0];
        const author = cols[1];
        if(author === "Mukesh"){
            console.log(`${author} - ${book}`)
            mukeshBook.push(book);
        }
    }
    console.log("Mukesh books : ", mukeshBook)
    expect(mukeshBook).toHaveLength(2)
    // sum of price
   let sum :number =0;
    for(let row of allRowData.slice(1)){
        const cols = await row.locator('td').allInnerTexts();
        const price = cols[3];
        sum = sum+Number(price);
    }
    console.log(sum);
    expect(sum).toEqual(7100);

 

});