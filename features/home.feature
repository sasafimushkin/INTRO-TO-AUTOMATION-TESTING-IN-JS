Feature: Home Page Functionality
  As a visitor of epam.com
  I want to access the home page, accept cookies, and view social links

  Background:
    Given I open the Home page

  Scenario: Verify the Home page title
    Then the page title should contain "EPAM"

  Scenario: Dismiss the cookie consent banner
    When I click the Accept cookies button
    Then the cookie banner should not be displayed

  Scenario: Verify the LinkedIn link in the footer
    Then the LinkedIn link should exist in the footer

  Scenario Outline: Verify social links exist in the footer
    Then the "<social>" link with href containing "<domain>" should exist in the footer

    Examples:
      | social   | domain       |
      | LinkedIn | linkedin.com |
      | Twitter  | twitter.com  |
