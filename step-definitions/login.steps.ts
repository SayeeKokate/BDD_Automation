import { Given, When, Then, Before, After, BeforeAll, AfterAll, setDefaultTimeout, World } from '@cucumber/cucumber';
import { chromium, Browser, BrowserContext, Page, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

setDefaultTimeout(120000);

let browser: Browser;
let context: BrowserContext;

// Define a shared fixture type for the page and page objects
export interface CustomWorld extends World {
  page: Page;
  loginPage: LoginPage;
}

BeforeAll(async () => {
  browser = await chromium.launch({ headless: true });
});

AfterAll(async () => {
  await browser.close();
});

Before(async function (this: CustomWorld) {
  context = await browser.newContext();
  this.page = await context.newPage();
  this.loginPage = new LoginPage(this.page);
});

After(async function (this: CustomWorld) {
  await context.close();
});

Given('user is on login page', async function (this: CustomWorld) {
  await this.page.goto('https://the-internet.herokuapp.com/login',
    {
      waitUntil: 'domcontentloaded',
      timeout: 120000
    
    });
});

When('user enters valid username and password', async function (this: CustomWorld) {
  await this.loginPage.login('tomsmith', 'SuperSecretPassword!');
});

When('user enters invalid credentials', async function (this: CustomWorld) {
  await this.loginPage.login('admin', 'wrong123');
});

Then('user should be navigated to dashboard', async function (this: CustomWorld) {
  await expect(this.page).toHaveURL(/secure/);
});

Then('error message should be displayed', async function (this: CustomWorld) {
  const errorLocator = this.loginPage.getErrorMessage();
  await expect(errorLocator).toBeVisible();
});

When('user enters {string} and {string}', async function (this: CustomWorld, username: string, password: string) {
  await this.loginPage.login(username, password);
});

Then('login result should be {string}', async function (this: CustomWorld, result: string) {
  if (result === 'success') {
    await expect(this.page).toHaveURL(/secure/);
  } else {
    const errorLocator = this.loginPage.getErrorMessage();
    await expect(errorLocator).toBeVisible();
  }
});


When('user clicks logout button', async function (this: CustomWorld) { 
  await this.page.click('a[href="/logout"]'); 
});

Then('user should be redirected to login page', async function (this: CustomWorld) { 
  await expect(this.page).toHaveURL(/login/); 
});