Feature: Services Page
  As a visitor of epam.com
  I want to visit the Services page and see the main heading

  Scenario: Verify main heading on Services page
    Given I open the Services page
    And I accept cookies if present
    Then the Services page URL should contain "/services"
    And the main services heading should be displayed

  Scenario Outline: Verify offered service sections are displayed
    Given I open the Services page
    And I accept cookies if present
    Then the service section "<serviceTitle>" should be displayed

    Examples:
      | serviceTitle                          |
      | Cloud & Platform Engineering          |
      | Quality Engineering & Test Automation |
      | Data, AI & Advanced Analytics         |
