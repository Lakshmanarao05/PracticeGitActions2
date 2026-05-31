import {test, expect, Locator} from "@playwright/test";
test("Verify PW Actions", async ({page})=>{
    page.goto('https://testautomationpractice.blogspot.com/');
    // Input box , text input
    const textBox :Locator = page.locator('input#name');
    await expect(textBox).toBeVisible();
    await expect(textBox).toBeEnabled();
    const maxlength:string | null= await textBox.getAttribute("maxlength");
    expect(maxlength).toBe('15');
    await textBox.fill("Lakshmana Rao");
    const inputValue = await textBox.inputValue();
    console.log("Input text box value : ",inputValue);
    expect(inputValue).toBe("Lakshmana Rao")
    await page.waitForTimeout(3000);
});
test("Verify radiobutton Actions", async ({page})=>{
    page.goto('https://testautomationpractice.blogspot.com/');    
    //Radio button
    const radioButton:Locator = page.locator('input[value="male"]');
    await expect(radioButton).toBeVisible();
    await expect(radioButton).toBeEnabled();
    expect(await radioButton.isChecked()).toBe(false)
    await radioButton.check();
    await expect(radioButton).toBeChecked();
    //Check box
    const checkBox : Locator = page.locator('input#sunday');
    await expect(checkBox).toBeVisible();
    await expect(checkBox).toBeEnabled();
    expect(await checkBox.isChecked()).toBe(false)
    await checkBox.check();
    await expect(checkBox).toBeChecked()
    await checkBox.uncheck()
    await page.waitForTimeout(3000);
});
test.only("verify all check box", async ({page})=>{
    page.goto('https://testautomationpractice.blogspot.com/');
    const days:string[] = ['Sunday', 'Monday', 'Tuesday', "Wednesday", 'Thursday', 'Friday', "Saturday"];
    const allCheckbox:Locator[] = days.map(input => page.getByLabel(input));
    /* for(let values of allCheckbox){
        await values.check()
        await expect(values).toBeChecked();
    }
    for(const unchecklast of allCheckbox.slice(4,7)){
        await unchecklast.uncheck();
        await expect(unchecklast).not.toBeChecked();
    }
    for(const index of allCheckbox){
        if(await index.isChecked()){
            await index.uncheck();
            await expect(index).not.toBeChecked();
        }
        else{
            await index.check()
            await expect(index).toBeChecked();
            }
    } */
   const indexes:number[] = [1,3,6];
   for(let i of indexes){
    await allCheckbox[i].check();
    await expect(allCheckbox[i]).toBeChecked();
   }
});