Feature: Ecommerce Validation

  @Regression
  Scenario: Placing The Order
    Given A login to Ecooomerce application with "naman7878@gmail.com" and "Naman@7878"
    When add "ZARA COAT 3" to cart
    Then verify "ZARA COAT 3" is displayed in the cart
    When Enter valid details and place the order
    Then Verify order is present in the orderhistory

  @Validation
  Scenario Outline: Placing The Order
    Given A login to EcooomercePractice application with "<username>" and "<password>"
    Then verify error message is displayed

    Examples:
    | username                  | password       |
    | naman7878@gmail.com       | Naman@7878     |
    | kanhanahak5678@gmail.com  |Kanha@789456123 |


