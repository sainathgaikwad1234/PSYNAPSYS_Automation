
import { test, expect } from '@playwright/test';

test('should complete the full workflow', async ({ page }) => {
  await page.goto('https://qa.app.psynap-sys.com/auth/login');
  await page.getByRole('textbox', { name: 'Organization' }).click();
  await page.getByRole('textbox', { name: 'Organization' }).fill('test');
  await page.getByRole('textbox', { name: 'Email' }).click();
  await page.getByRole('textbox', { name: 'Email' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill('sainath.gaikwad+4@thinkitive.com');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('Sai1234#');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.getByRole('link', { name: 'Calendar' }).click();
  await page.getByRole('button', { name: 'Add Event' }).click();
  await page.getByRole('textbox', { name: 'Enter Title (External' }).click();
  await page.getByRole('textbox', { name: 'Enter Title (External' }).fill('abjb');
  await page.getByRole('textbox', { name: 'Appointment Type' }).click();
  await page.getByRole('option', { name: 'Individual' }).click();
  await page.getByRole('textbox', { name: 'Client Name' }).click();
  await page.getByRole('option', { name: 'Phillip Bolton' }).click();
  await page.getByRole('textbox', { name: 'CPT Code' }).click();
  await page.getByRole('option', { name: '(hi)' }).click();
  await page.getByRole('textbox', { name: 'Date & Time' }).click();
  await page.locator('div').filter({ hasText: /^August 2025$/ }).getByRole('button').nth(2).click();
  await page.getByRole('button', { name: '6 August 2025', exact: true }).click();
  await page.locator('#date-time-hh').click();
  await page.getByRole('option', { name: '10' }).locator('span').click();
  await page.locator('div').filter({ hasText: /^HM$/ }).getByRole('button').click();
  await page.locator('div').filter({ hasText: /^Repeat Appointment$/ }).locator('span').nth(1).click();
  await page.getByRole('textbox', { name: 'Session Type' }).click();
  await page.getByRole('option', { name: 'Virtual', exact: true }).click();
  await page.getByRole('button', { name: 'Book Appointment' }).click();
  await page.getByRole('button', { name: 'Close' }).click();
});