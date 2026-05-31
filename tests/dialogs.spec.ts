import {test, expect, Locator} from "@playwright/test";
test('verify alert dialog', async ({page})=>{
await page.goto('https://testautomationpractice.blogspot.com/');
//Register a dialog handler event
page.on('dialog', (dialog)=>{
   console.log("Type of dialog : ",dialog.type()); //return type of the alert
   expect(dialog.type()).toContain('alert');
   console.log("Dialog text : ", dialog.message());
   expect(dialog.message()).toContain("I am an alert box!")//returns message from dialog
   dialog.accept(); 
})
await page.locator('#alertBtn').click();//open the dialog
await page.waitForTimeout(3000);
});

test('Verify confirmation dialog', async ({page})=>{
await page.goto('https://testautomationpractice.blogspot.com/');
//Register a dialog handler event
page.on('dialog', (dialog)=>{
   console.log("Type of dialog : ",dialog.type()); //return type of the alert
   expect(dialog.type()).toContain('confirm');
   console.log("Dialog text : ", dialog.message());
   expect(dialog.message()).toContain("Press a button!")//returns message from dialog
   //dialog.accept();//close dialog by accepting
   dialog.dismiss();//close dialog by dismissing
})
await page.locator('#confirmBtn').click();//open confirmation dialog

const afterConfirm:Locator = page.locator("#demo");
const message = await afterConfirm.innerText();
expect(message).toContain('You pressed')
console.log("Message after accept or cancel : ", message);

});

test.only('Verify prompt dialog', async ({page})=>{
await page.goto('https://testautomationpractice.blogspot.com/');
//Register a dialog handler event
page.on('dialog', async (dialog)=>{
   console.log("Type of dialog : ",dialog.type()); //return type of the alert
   expect(dialog.type()).toContain('prompt');
   console.log("Dialog text : ", dialog.message());
   expect(dialog.message()).toContain("Please enter your name")//returns message from dialog
   console.log("Default message : ", dialog.defaultValue());//return default value of prompt
   expect(dialog.defaultValue()).toContain('Harry Potter');
   await dialog.accept('Lakshmana');//close dialog by accepting
   //await dialog.dismiss();//close dialog by dismissing
})
await page.locator('#promptBtn').click();//open prompt dialog

const afterConfirm:Locator = page.locator("#demo");
const message = await afterConfirm.innerText();
expect(message).toContain('Hello Lakshmana! How are you today?')
//expect(message).toContain('User cancelled the prompt.')
console.log("Message after accept or cancel : ", message);

});