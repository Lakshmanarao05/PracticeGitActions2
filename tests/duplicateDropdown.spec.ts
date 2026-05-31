import {test, expect, Locator} from "@playwright/test";
test('Verify duplicate drop down', async ({page}) =>{
await page.goto('https://testautomationpractice.blogspot.com/');
//const listOfElements:string[] = await page.locator('#colors option').allTextContents(); // having duplicate elements
const listOfElements:string[] = await page.locator('#animals option').allTextContents();


 const havingDuplicate: string[] = listOfElements.map(index => index.trim());
// console.log(havingDuplicate);
let uniqueElements = new Set<string>(); //duplicates not allowed
let duplicateElements:string[] = []; // allow duplicate eleme
for(const text of havingDuplicate){
    if(uniqueElements.has(text)){
        duplicateElements.push(text);
    }
    else{
        uniqueElements.add(text);
    }
}
expect(duplicateElements.length).toBe(0)

});