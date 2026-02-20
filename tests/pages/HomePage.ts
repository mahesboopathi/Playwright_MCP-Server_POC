
import { Page } from '@playwright/test';
import appConfig from '../testdata/appConfig.json';

export class HomePage {
  readonly page: Page;
  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto(appConfig.baseUrl);
  }

  async navigateToRegister() {
    await this.page.click('a.ico-register');
  }
}
