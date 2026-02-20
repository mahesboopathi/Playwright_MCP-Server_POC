import { test, createBdd } from 'playwright-bdd';
import { expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { SearchPage } from '../pages/SearchPage';
import { ProductPage } from '../pages/ProductPage';

const { Given, When, Then } = createBdd(test);


let homePage: HomePage;
let searchPage: SearchPage;
let productPage: ProductPage;
let initialCartCount: number;

Given('I am on the home page', async ({ page }) => {
  homePage = new HomePage(page);
  searchPage = new SearchPage(page);
  productPage = new ProductPage(page);
  await homePage.goto();
  initialCartCount = await productPage.getCartCount();
});

When('I search for product {string}', async ({}, productName: string) => {
  await searchPage.searchProduct(productName);
});

When('I open the product details', async () => {
  await searchPage.openProductDetails('14.1-inch Laptop');
});

When('I add the product to cart', async () => {
  await productPage.addToCart();
});

When('I click the Shopping cart link', async () => {
  await productPage.page.click('a.ico-cart');
});

Then('the cart count should increase', async () => {
  // Assert that the product is present in the cart table with quantity 1
  const row = await productPage.page.waitForSelector('table tr:has-text("14.1-inch Laptop")');
  const quantityInput = await row.$('input[type="text"]');
  const quantity = await quantityInput?.getAttribute('value');
  expect(quantity).toBe('1');
});
