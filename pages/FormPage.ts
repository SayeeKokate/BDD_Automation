import { Page } from '@playwright/test';

export class FormPage {
  constructor(private page: Page) {}

  async navigate() {
    await this.page.goto('https://demoqa.com/text-box');
  }

  async fillForm(name: string, email: string) {
    await this.page.fill('#userName', name);
    await this.page.fill('#userEmail', email);
  }

  async submitForm() {
    await this.page.click('#submit');
  }
}
