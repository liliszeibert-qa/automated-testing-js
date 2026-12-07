Feature: EPAM Careers page

  Scenario: User views the Careers page heading
    Given the user opens the Careers page
    Then the Careers page heading should be displayed

  Scenario: User navigates to the job search page
    Given the user opens the Careers page
    When the user clicks the job search button
    Then the job search page should be opened