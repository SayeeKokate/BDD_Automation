import { test, expect} from '@playwright/test';

test('Playwright HTML Report Demo', 
    async({ page }) => {
        await page.goto('http://demoqa.com/text-box');
        await expect (page.locator('#userName')).toBeVisible();
    });