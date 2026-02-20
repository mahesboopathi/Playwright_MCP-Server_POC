
import { chromium } from '@playwright/test';
import testData from './tests/testdata/userRegistration.json';
import appConfig from './tests/testdata/appConfig.json';
import { generateRandomEmail } from './tests/utils/generators';

export default async function globalSetup() {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto(appConfig.baseUrl);
  await page.click('a.ico-register');

  // Fill registration form
  const user = { ...testData.validUser, email: generateRandomEmail() };
  await page.fill('input#FirstName', user.firstName);
  await page.fill('input#LastName', user.lastName);
  await page.fill('input#Email', user.email);
  await page.fill('input#Password', user.password);
  await page.fill('input#ConfirmPassword', user.password);
  await page.click('input#register-button');

  // Wait for registration to complete
  await page.waitForSelector('.result:has-text("Your registration completed")');

  // Save storage state
  await page.context().storageState({ path: 'storageState.json' });
  await browser.close();
}
