import {test, expect, Locator} from '@playwright/test';
test('Self axes', async ({page})=>{
    await page.goto("https://www.w3schools.com/html/html_tables.asp");
    const selfAxes:Locator = page.locator("//td[text() = 'Germany']/self::td");
    await expect(selfAxes).toHaveText('Germany');

    //parent axes
    const parentAxes : Locator = page.locator("//td[text() = 'Germany']/parent::tr");
    console.log(await parentAxes.textContent());
    await expect(parentAxes).toContainText('Alfreds Futterkiste');
    //child axes
    const  childAxes :Locator = page.locator('//table[@id="customers"]//tr[2]/child::td[2]');
    await expect(childAxes).toHaveText("Maria Anders");

    const  completechildAxes :Locator = page.locator('//table[@id="customers"]//tr[2]/child::td');
    await expect(completechildAxes).toHaveCount(3)

    //ancestor 
    const table:Locator = page.locator("//td[text()='Germany']/ancestor::table");
    await expect(table).toHaveAttribute("id", "customers")

    //descendant axses
    const completeTable = page.locator("//div/table[@id='customers']/descendant::td");
    await expect(completeTable).toHaveCount(18);

    //following axes
    const following:Locator = page.locator("//table[@id='customers']//tr[3]/following::td[2]")
    await expect(following).toHaveText('Roland Mendel')
    
  //td[text()='Helen Bennett']/preceding::td - preceding axes
  //td[text()='Helen Bennett']/preceding-sibling::td - preceding-sibling axes

});
