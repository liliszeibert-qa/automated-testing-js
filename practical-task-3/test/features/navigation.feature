Feature: EPAM website navigation

  Scenario Outline: User navigates to different website sections
    Given the user is on the EPAM homepage
    When the user navigates to "<page>"
    Then the page URL should contain "<expectedUrl>"

    Examples:
      | page       | expectedUrl |
      | Services   | /services   |
      | Insights   | /insights   |
      | About      | /about      |
      | Careers    | /careers    |