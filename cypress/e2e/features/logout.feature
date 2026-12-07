@demo @regression @e2e
Feature: End the current OrangeHRM session

  Background:
    Given I am signed in

  @OUT-01 @smoke
  Scenario: Logout returns the user to Login
    When I log out using the account menu
    Then the login page is displayed

  @OUT-02
  Scenario: The Dashboard cannot be opened after logout
    When I log out using the account menu
    Then the login page is displayed
    When I request the protected Dashboard
    Then the login page is displayed

  @OUT-03
  Scenario: The account can start a new session after logout
    When I log out using the account menu
    Then the login page is displayed
    When I sign in with the configured account
    Then the authenticated Dashboard is displayed
