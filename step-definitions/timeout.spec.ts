import { test, expect } from '@playwright/test';

test('Page Load Timeout', async ({ page }) => { 
    await page.goto( 'https://demoqa.com/text-box',
         { timeout: 1 } 
        ); 
    });

test('Element Timeout', async ({ page }) => { 
    await page.goto('https://demoqa.com/text-box')
    await page.waitForSelector('#nonExistingElement'); 
});

test('Step Timeout', async ({ page }) => { 
    test.setTimeout(5000);
    await page.goto('https://demoqa.com/text-box');
    await new Promise(resolve => 
        setTimeout(resolve, 10000)
    ); 
    });

test('Locator Timeout', async ({ page }) => { 
    await page.goto('https://demoqa.com/text-box');
    await page.locator('#missingButton').click(); 
});

test('Assertion Timeout', async ({ page }) => { 
    await page.goto('https://demoqa.com/text-box');
    await expect(page.locator('#missingElement')).toBeVisible({ timeout: 5000, }); 
});