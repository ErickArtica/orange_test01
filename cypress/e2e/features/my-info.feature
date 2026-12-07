@demo @regression @e2e
Feature: View my employee profile

  @INFO-01 @smoke @sanity
  Scenario: My Info opens the current account's Personal Details
    Given I am signed in
    When I open "My Info" from the sidebar
    Then the Personal Details page displays the account's name fields
