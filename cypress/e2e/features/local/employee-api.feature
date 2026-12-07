@local @regression @api
Feature: Validate the employee REST API on an isolated instance

  @API-01
  Scenario: The employee collection requires a session
    When I request the employee collection without a session
    Then the employee API returns an unauthorized error

  @API-02
  Scenario: Filtering by employee ID returns the matching synthetic employee
    Given I am signed in
    And a synthetic employee exists
    When I request the employee collection filtered by its ID
    Then the response contains only that employee and a total of one

  @API-03
  Scenario: The personal-details resource returns the synthetic employee identity
    Given I am signed in
    And a synthetic employee exists
    When I request the synthetic employee's personal details
    Then the personal details response identifies the same employee
