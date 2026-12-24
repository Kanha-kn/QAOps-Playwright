Feature: Ecoomerce Error Validation

  @Validation
  Scenario Outline: Placing The Order
    Given A login to EcooomercePractice application with "<username>" and "<password>"
    Then verify error message is displayed

    Examples:
    | username                  | password       |
    | naman7878@gmail.com       | Naman@7878     |
    | kanhanahak5678@gmail.com  |Kanha@789456123 |


# Parametrization, Parallel, rerun failed test cases, generate html report
   