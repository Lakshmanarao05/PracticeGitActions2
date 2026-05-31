import {test, expect} from '@playwright/test';

//only annotation
test('only annotation', async ({page}) => {
    await page.goto('https://www.google.com/');
    await expect(page).toHaveTitle('Google');
});
//skip annotation
test.skip('skip annotation', async ({page}) => {
    await page.goto('https://www.google.com/');
    await expect(page).toHaveTitle('Google');
});
//skip based on the condition
test('skip based on condition', async ({page, browserName}) => {
    test.skip(browserName == "chromium", 'this test skipped if browser name is other than chromium')
    await page.goto('https://www.google.com/');
    await expect(page).toHaveTitle('Google');
});
//fail annotation
test.fail('fail annotation', async ({page}) => {
    await page.goto('https://www.google.com/');
    await expect(page).toHaveTitle('Google');
});

//fixme annotation(no implementation of test)
test.fixme('fixme annotation', async ({page}) => {
    await page.goto('https://www.google.com/');
   
});

//slow annotation
test.fail('slow annotation', async ({page}) => {
    test.slow();//triple the default time(90secs)
    await page.goto('https://www.google.com/');
    await expect(page).toHaveTitle('Google');
});