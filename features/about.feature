Feature: About Page Navigation
  As a visitor of epam.com
  I want to navigate to the About page from the header menu

  Scenario: Navigate to About page from header
    Given I open the Home page
    And I accept cookies if present
    When I click on the About link in the header navigation
    Then I should be navigated to the "/about" page

  Scenario Outline: Navigate to header menu pages
    Given I open the Home page
    And I accept cookies if present
    When I click on the "<linkText>" link in the header navigation
    Then I should be navigated to the "<expectedPath>" page

    Examples:
      | linkText | expectedPath |
      | About    | /about       |
      | Services | /services    |
      | Search   | /search      |
