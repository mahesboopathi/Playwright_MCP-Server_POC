import { Page } from '@playwright/test';

export class CheckoutPage {
  readonly page: Page;
  constructor(page: Page) {
    this.page = page;
  }

  async fillBillingAddress() {
    // Fill billing address (assume default address is pre-filled, otherwise fill fields)
    await this.page.click('input.button-1.new-address-next-step-button');
  }

  async continueShippingMethod() {
    await this.page.click('input.button-1.shipping-method-next-step-button');
  }

  async selectPaymentMethod() {
    await this.page.click('input.button-1.payment-method-next-step-button');
  }

  async confirmOrder() {
    await this.page.click('input.button-1.confirm-order-next-step-button');
    await this.page.waitForSelector('.title:has-text("Your order has been successfully processed!")');
  }

  async getSuccessMessage() {
    return await this.page.textContent('.title');
  }
}
