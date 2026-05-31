import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://demowebshop.tricentis.com/');
  await page.getByRole('link', { name: 'Tricentis Demo Web Shop' }).click();
  await page.locator('#small-searchterms').click();
  await page.locator('#small-searchterms').fill('laptops');
  await page.getByRole('link', { name: 'Electronics' }).first().click();
  await page.getByRole('link', { name: 'Cell phones' }).first().click();
  await page.getByRole('link', { name: 'Picture of Smartphone' }).click();
  await expect(page.getByRole('img', { name: 'Picture of Smartphone' })).toBeVisible();
});