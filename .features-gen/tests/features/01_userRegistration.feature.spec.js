// Generated from: tests\features\01_userRegistration.feature
import { test } from "playwright-bdd";

test.describe('User Registration', () => {

  test('Register a new user in the Demo Web shop', async ({ Given, When, Then, And, page }) => { 
    await Given('I open the home page', null, { page }); 
    await When('I navigate to the register page', null, { page }); 
    await And('I fill registration form with valid details'); 
    await And('I submit the registration button'); 
    await Then('I should see registration success message'); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('tests\\features\\01_userRegistration.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":2,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":3,"keywordType":"Context","textWithKeyword":"Given I open the home page","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":4,"keywordType":"Action","textWithKeyword":"When I navigate to the register page","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"And I fill registration form with valid details","stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"And I submit the registration button","stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":7,"keywordType":"Outcome","textWithKeyword":"Then I should see registration success message","stepMatchArguments":[]}]},
]; // bdd-data-end