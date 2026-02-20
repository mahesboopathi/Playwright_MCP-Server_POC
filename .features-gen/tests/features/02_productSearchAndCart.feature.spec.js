// Generated from: tests\features\02_productSearchAndCart.feature
import { test } from "playwright-bdd";

test.describe('Product Search and Cart', () => {

  test('Search and add product to cart', async ({ Given, When, Then, And, page }) => { 
    await Given('I am on the home page', null, { page }); 
    await When('I search for product "14.1-inch Laptop"'); 
    await And('I open the product details'); 
    await And('I add the product to cart'); 
    await And('I click the Shopping cart link'); 
    await Then('the cart count should increase'); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('tests\\features\\02_productSearchAndCart.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":2,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":3,"keywordType":"Context","textWithKeyword":"Given I am on the home page","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":4,"keywordType":"Action","textWithKeyword":"When I search for product \"14.1-inch Laptop\"","stepMatchArguments":[{"group":{"start":21,"value":"\"14.1-inch Laptop\"","children":[{"start":22,"value":"14.1-inch Laptop","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":9,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"And I open the product details","stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"And I add the product to cart","stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":7,"keywordType":"Action","textWithKeyword":"And I click the Shopping cart link","stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":8,"keywordType":"Outcome","textWithKeyword":"Then the cart count should increase","stepMatchArguments":[]}]},
]; // bdd-data-end