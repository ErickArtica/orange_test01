@local @regression @e2e
Feature: Maintain synthetic employees in OrangeHRM

  Background:
    Given I am signed in

  @PIM-06
  Scenario: A blank Add Employee form requires first and last names
    When I open "PIM" from the sidebar
    And I open the Add Employee form
    And I save the Add Employee form
    Then both employee name fields show a required error

  @PIM-07
  Scenario: The Add Employee form rejects a first name over 30 characters
    When I open "PIM" from the sidebar
    And I open the Add Employee form
    And I set a first name one character over the limit
    Then the first name shows the maximum-length error

  @PIM-08
  Scenario: A first name at the 30-character limit is saved without truncation
    Given I reserve a synthetic employee whose first name is at the limit
    When I save the synthetic employee using the Add Employee form
    Then the new profile contains the complete synthetic first name and employee ID

  @PIM-09
  Scenario: An existing employee ID cannot be assigned to a new employee
    Given a synthetic employee exists
    When I open "PIM" from the sidebar
    And I open the Add Employee form
    And I enter the existing synthetic employee ID
    Then the Add Employee form rejects the duplicate ID

  @PIM-10 @sanity
  Scenario: A newly created employee is indexed in the employee list
    Given I reserve a synthetic employee
    When I save the synthetic employee using the Add Employee form
    And I search for the synthetic employee in PIM
    Then the list shows the synthetic ID and last name in one row

  @PIM-11
  Scenario: Deleting a synthetic employee removes it from the filtered list
    Given a synthetic employee exists
    When I search for the synthetic employee in PIM
    And I delete the synthetic employee from the list
    Then the employee list shows no records
    And the synthetic employee ID is absent from the employee API
