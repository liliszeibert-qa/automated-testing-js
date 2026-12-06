Feature: EPAM cookie consent

  Scenario: User accepts all cookies
    Given the user opens the EPAM homepage
    Then the cookie banner should be displayed
    When the user accepts all cookies
    Then the cookie banner should disappear