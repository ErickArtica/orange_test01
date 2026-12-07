@local @regression @e2e
Feature: Validate updates to a synthetic employee profile

  Background:
    Given I am signed in
    And a synthetic employee exists
    And its Personal Details page is open

  @INFO-05 @sanity
  Scenario: Saving Other Id persists the new value after reload
    When I save a new Other Id on the synthetic profile
    And I reload the synthetic profile
    Then the new Other Id is displayed

  @INFO-06
  Scenario: Contact Details rejects an email without an address format
    When I open the "Contact Details" profile tab
    And I enter an invalid work email
    Then the work email field shows a format error
