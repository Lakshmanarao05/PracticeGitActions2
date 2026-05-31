import {test, expect, Locator} from "@playwright/test";
test("verify comparing methods", async ({page}) => {
await page.goto('https://demowebshop.tricentis.com/');
const groupOfElements:Locator = page.locator(".product-title");
console.log('Using innerText(): ',await groupOfElements.nth(0).innerText());
console.log('Using textContent(): ',await groupOfElements.nth(1).textContent());
console.log('Using First(): ',await groupOfElements.first().innerText());
console.log('Using last(): ',await groupOfElements.last().textContent());
console.log("************************Using for loop******************")
const count:number = await groupOfElements.count();
for(let i=0; i<count; i++){
    //console.log(await groupOfElements.nth(i).innerText());
    //console.log(await groupOfElements.nth(i).textContent()); //extract text include whitespaces, line breaks, hidden elements
    const productsNames : string | null = await groupOfElements.nth(i).textContent();
    console.log(productsNames?.trim());
}

});