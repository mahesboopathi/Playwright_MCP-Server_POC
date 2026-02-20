Feature: Checkout Process
  Scenario: Complete checkout
    Given I open the shopping cart
    When I accept terms and proceed to checkout
    And I fill test data for all the mandatory billing address details and click continue
    And I click continue for Shipping address with default
    And I choose any shipping method and click continue
    And I select payment method as COD and click continue
    And I click continue for payment information
    And I verify confirm order and click continue
