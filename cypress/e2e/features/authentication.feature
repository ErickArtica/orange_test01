@demo @regression @e2e
Feature: Sign in to OrangeHRM

  @AUTH-01 @smoke
  Scenario: Valid credentials open the protected Dashboard
    Given the login page is open
    When I sign in with the configured account
    Then the authenticated Dashboard is displayed
