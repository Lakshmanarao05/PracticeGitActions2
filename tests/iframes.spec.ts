import {test, expect, Locator, Frame} from '@playwright/test';
test('Verify iframe', async ({page}) => {
await page.goto('https://ui.vision/demo/webtest/frames/');
//total no of frames present on the page
const frames:Frame[] = page.frames();
console.log("No of frames : ", frames.length)

/* //Approach:1 using page.frame()
const frame : Frame | null = page.frame({url:"https://ui.vision/demo/webtest/frames/frame_1.html"});

//await frame?.locator("input[name='mytext1']").fill('Hello');// without if condition we cannot execute, we execute by ?
if(frame){
    await frame.locator("input[name='mytext1']").fill('Hello');
    //await frame.fill("input[name='mytext1']", 'Hello');
}else{
    console.log("Frame is not available!....")
} */
//Approach:2 using page.frameLocator()
const inputBox = page.frameLocator("[src='frame_1.html']").locator("input[name='mytext1']");
await inputBox.fill("Hello")
await page.waitForTimeout(3000);
}); 

test.only('Verify inner/child iframe', async ({page}) => {
await page.goto('https://ui.vision/demo/webtest/frames/');
const frame3 = page.frame({url:"https://ui.vision/demo/webtest/frames/frame_3.html"});
if(frame3){
    await frame3.locator("input[name='mytext3']").fill("Welcome");
    const childFrames = frame3.childFrames()
    console.log("No of child frames in frame3..", childFrames.length);//only 1 child frame
    const radio = childFrames[0].getByLabel('I am a human');// grap the first child frame using index
    await radio.check();//select radio button
    await expect(radio).toBeChecked();
}else{
    console.log("Frame3 is not found....")
}


await page.waitForTimeout(3000);
}); 
