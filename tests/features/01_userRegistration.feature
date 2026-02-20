Feature: User Registration
  Scenario: Register a new user in the Demo Web shop
    Given I open the home page
    When I navigate to the register page
    And I fill registration form with valid details
    And I submit the registration button
    Then I should see registration success message
