
import { test, createBdd } from 'playwright-bdd';
import checkoutData from '../testdata/checkoutProcess.json';
import appConfig from '../testdata/appConfig.json';
import { expect } from '@playwright/test';

const { Given, When, Then } = createBdd(test);

Given('I open the shopping cart', async ({ page }) => {
  await page.goto(appConfig.baseUrl + 'cart');
});

When('I accept terms and proceed to checkout', async ({ page }) => {
  await page.check('#termsofservice');
  await page.click('button[name="checkout"]');
});

When('I fill test data for all the mandatory billing address details and click continue', async ({ page }) => {
  // Fill billing address with external test data
  const billing = checkoutData.billingAddress;
  await page.selectOption('#BillingNewAddress_CountryId', billing.country);
  await page.fill('#BillingNewAddress_City', billing.city);
  await page.fill('#BillingNewAddress_Address1', billing.address1);
  await page.fill('#BillingNewAddress_ZipPostalCode', billing.zip);
  await page.fill('#BillingNewAddress_PhoneNumber', billing.phone);
  const continueBtn = page.locator('#billing-buttons-container input.button-1.new-address-next-step-button');
  await continueBtn.waitFor({ state: 'visible' });
  await continueBtn.click({ force: true });
});

When('I click continue for Shipping address with default', async ({ page }) => {
  // Click continue for shipping address (default)
  const continueBtn = page.locator('#shipping-buttons-container input.button-1.new-address-next-step-button');
  await continueBtn.waitFor({ state: 'visible' });
  await continueBtn.click({ force: true });
});


When('I choose any shipping method and click continue', async ({ page }) => {
  // Choose any shipping method (select first available) if option exists
  const option = await page.$('input[name="shippingoption"]');
  if (option && await option.isVisible()) {
    await option.check();
    await page.waitForSelector('input.button-1.shipping-method-next-step-button', { state: 'visible' });
    if (await page.isEnabled('input.button-1.shipping-method-next-step-button')) {
      await page.click('input.button-1.shipping-method-next-step-button');
    }
  }
});

When('I select payment method as COD and click continue', async ({ page }) => {
  // Select payment method as COD (Cash On Delivery) if option exists
  const codOption = await page.$('input[value="CashOnDelivery"]');
  if (codOption && await codOption.isVisible()) {
    await codOption.check();
    await page.waitForSelector('input.button-1.payment-method-next-step-button', { state: 'visible' });
    if (await page.isEnabled('input.button-1.payment-method-next-step-button')) {
      await page.click('input.button-1.payment-method-next-step-button');
    }
  }
});

When('I verify confirm order and click continue', async ({ page }) => {
  // Verify confirm order page and click continue if present
  const confirmTitle = await page.$('.title:has-text("Confirm Order")');
  if (confirmTitle && await confirmTitle.isVisible()) {
    await page.click('input.button-1.confirm-order-next-step-button');
    await page.waitForSelector('.title:has-text("Your order has been successfully processed!")');
    const successMsg = await page.textContent('.title');
    expect(successMsg).toContain('successfully processed');
  }
});

When('I click continue for payment information', async ({ page }) => {
  // Click continue for payment information if button exists
  const btn = await page.$('input.button-1.payment-info-next-step-button');
  if (btn && await btn.isVisible()) {
    await page.waitForSelector('input.button-1.payment-info-next-step-button', { state: 'visible' });
    if (await page.isEnabled('input.button-1.payment-info-next-step-button')) {
      await btn.click();
    }
  }
});
