import { Page } from '@playwright/test';

export class ProductPage {
  readonly page: Page;
  constructor(page: Page) {
    this.page = page;
  }

  async addToCart() {
    await this.page.click('input[value="Add to cart"]');
  }

  async getCartCount() {
    const countText = await this.page.textContent('.cart-qty');
    return countText ? parseInt(countText.replace(/[^0-9]/g, '')) : 0;
  }
}
