import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://demowebshop.tricentis.com/');
  await page.getByRole('link', { name: 'Tricentis Demo Web Shop' }).click();
  await expect(page.locator('#small-searchterms')).toBeVisible();
  await page.locator('#small-searchterms').click();
  await page.locator('#small-searchterms').fill('laptops');
  await page.locator('#small-searchterms').press('Enter');
  await page.locator('#small-searchterms').click();
});