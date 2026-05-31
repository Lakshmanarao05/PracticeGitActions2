import {test, expect, Locator} from '@playwright/test';
test('Verify Auto suggest drop down', async ({page})=>{
    await page.goto('https://www.amazon.in/');
    await page.locator("input#twotabsearchtextbox").fill('smart');
    await page.waitForTimeout(3000);
    //Get all the suggested options --> ctrl+shift+p in DOM -> type "emulated a focused page" over command 
    const options : Locator = page.locator('span.s-heavy');
    // const particularElement : string = await options.nth(3).innerText();
    // console.log("Specific element : ", particularElement)
    const count = await options.count();
    console.log("Suggested count : ", count)
    const autoSuggest:string[] = await page.locator('span.s-heavy').allTextContents()
    // autoSuggest.forEach(function(Element, index){
    //     console.log(index+" : "+Element.trim());
    // });
    // select or click the specific suggested option
    for(let i =0; i<count; i++){
        const text = await options.nth(i).innerText();
        if(text === "watch for man"){
            options.nth(i).click();
            break;
        }
    } 
      await page.waitForTimeout(5000); 
});