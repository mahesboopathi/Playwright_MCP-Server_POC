Feature: Product Search and Cart
  Scenario: Search and add product to cart
    Given I am on the home page
    When I search for product "14.1-inch Laptop"
    And I open the product details
    And I add the product to cart
    And I click the Shopping cart link
    Then the cart count should increase
