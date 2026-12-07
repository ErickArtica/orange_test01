@demo @regression @e2e
Feature: Browse employees without changing data

  Background:
    Given I am signed in
    And I open "PIM" from the sidebar

  @PIM-01 @smoke
  Scenario: The employee list displays its identifying columns
    Then the employee list displays the "Id" and "Last Name" columns

  @PIM-02
  Scenario: Searching for an unassigned ID returns no employees
    When I search for an unassigned employee ID
    Then the employee list shows no records

  @PIM-03 @sanity
  Scenario: Reset clears the employee ID filter
    When I search for an unassigned employee ID
    Then the employee list shows no records
    When I reset the employee filters
    Then the employee ID filter is empty

  @PIM-04
  Scenario: The Add Employee form exposes name and employee ID fields
    When I open the Add Employee form
    Then the employee name and ID fields are available

  @PIM-05
  Scenario: Cancelling Add Employee returns to the list
    When I open the Add Employee form
    And I cancel adding the employee
    Then the employee list is displayed
