@demo @regression @e2e
Feature: View my employee profile

  Background:
    Given I am signed in
    And I open "My Info" from the sidebar

  @INFO-01 @smoke @sanity
  Scenario: My Info opens the current account's Personal Details
    Then the Personal Details page displays the account's name fields

  @INFO-02
  Scenario: Contact Details exposes the address and email inputs
    When I open the "Contact Details" profile tab
    Then Contact Details displays the "Street 1" and "Work Email" fields

  @INFO-03
  Scenario: Emergency Contacts displays contact table columns
    When I open the "Emergency Contacts" profile tab
    Then Emergency Contacts displays the "Name" and "Relationship" columns

  @INFO-04
  Scenario: Returning to Personal Details keeps the same profile
    Given I note the current profile URL
    When I open the "Contact Details" profile tab
    And I open the "Personal Details" profile tab
    Then the same Personal Details page is displayed
