Feature: Search Functionality & Data-Driven Search
  As a visitor of epam.com
  I want to search for topics on the website
  So that I can find relevant content

  Scenario: Direct URL search results display matching link
    Given I open the Search page with query "automation"
    And I accept cookies if present
    Then the search results page URL should contain "q=automation"
    And the search result link for "automation" should be displayed

  # Advanced BDD: Scenario Outline with Examples data table
  Scenario Outline: Perform data-driven search from the search form
    Given I open the Search page
    And I accept cookies if present
    When I enter "<keyword>" into the search input and submit
    Then the search results page URL should contain "<expectedParam>"

    Examples:
      | keyword     | expectedParam |
      | engineering | engineering   |
      | cloud       | cloud         |
      | automation  | automation    |
