import { test, expect } from '@playwright/test';

test('Element Not Found Failure', async ({ page }) => { await page.goto('https://demoqa.com/text-box');

await page.fill('#wrongUserName', 'Sayee'); });

test('Incorrect Locator Failure', async ({ page }) => { await page.goto('https://demoqa.com/text-box');

await page.click('#submit123'); });

test('Assertion Mismatch Failure', async ({ page }) => { await page.goto('https://demoqa.com/text-box');

await expect(page.locator('#wrongOutput')).toBeVisible(); });

test('Navigation Failure', async ({ page }) => { await page.goto('https://demoqa.com/invalid-page');

await expect(page).toHaveURL(/text-box/); });

test('Validation Failure', async ({ page }) => { await page.goto('https://demoqa.com/text-box');

await page.fill('#userName', 'Sayee'); await page.fill('#userEmail', 'invalid123');

await page.click('#submit');

await expect(page.locator('#output')).toBeVisible(); });