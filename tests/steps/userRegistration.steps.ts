//import { test, createBdd } from 'playwright-bdd';
import { test, createBdd } from 'playwright-bdd';
import { expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { RegisterPage } from '../pages/RegisterPage';
import testData from '../testdata/userRegistration.json';
import { generateRandomEmail } from '../utils/generators';

const { Given, When, Then } = createBdd(test);

let homePage: HomePage;
let registerPage: RegisterPage;
let userData: any;

Given('I open the home page', async ({ page }) => {
  homePage = new HomePage(page);
  await homePage.goto();
});

When('I navigate to the register page', async ({ page }) => {
  await homePage.navigateToRegister();
  registerPage = new RegisterPage(page);
});

When('I fill registration form with valid details', async () => {
  userData = { ...testData.validUser, email: generateRandomEmail() };
  await registerPage.fillRegistrationForm(userData);
});

When('I submit the registration button', async () => {
  await registerPage.submitForm();
});

Then('I should see registration success message', async () => {
  const message = await registerPage.getSuccessMessage();
  expect(message).toContain('Your registration completed');

  // Save storage state for session reuse
  await registerPage.page.context().storageState({ path: 'storageState.json' });

  await registerPage.page.waitForTimeout(1000); // Short wait to ensure file is written
});
