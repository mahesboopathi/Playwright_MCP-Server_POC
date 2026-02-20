// Generated from: tests\features\03_checkoutProcess.feature
import { test } from "playwright-bdd";

test.describe('Checkout Process', () => {

  test('Complete checkout', async ({ Given, When, And, page }) => { 
    await Given('I open the shopping cart', null, { page }); 
    await When('I accept terms and proceed to checkout', null, { page }); 
    await And('I fill test data for all the mandatory billing address details and click continue', null, { page }); 
    await And('I click continue for Shipping address with default', null, { page }); 
    await And('I choose any shipping method and click continue', null, { page }); 
    await And('I select payment method as COD and click continue', null, { page }); 
    await And('I click continue for payment information', null, { page }); 
    await And('I verify confirm order and click continue', null, { page }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('tests\\features\\03_checkoutProcess.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":2,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":3,"keywordType":"Context","textWithKeyword":"Given I open the shopping cart","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":4,"keywordType":"Action","textWithKeyword":"When I accept terms and proceed to checkout","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"And I fill test data for all the mandatory billing address details and click continue","stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"And I click continue for Shipping address with default","stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":7,"keywordType":"Action","textWithKeyword":"And I choose any shipping method and click continue","stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":8,"keywordType":"Action","textWithKeyword":"And I select payment method as COD and click continue","stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"And I click continue for payment information","stepMatchArguments":[]},{"pwStepLine":14,"gherkinStepLine":10,"keywordType":"Action","textWithKeyword":"And I verify confirm order and click continue","stepMatchArguments":[]}]},
]; // bdd-data-end