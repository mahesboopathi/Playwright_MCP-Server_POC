
import { Page } from '@playwright/test';
import appConfig from '../testdata/appConfig.json';

export class CartPage {
  readonly page: Page;
  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto(appConfig.baseUrl + 'cart');
  }

  async acceptTerms() {
    await this.page.check('#termsofservice');
  }

  async proceedToCheckout() {
    await this.page.click('button[name="checkout"]');
  }
}
