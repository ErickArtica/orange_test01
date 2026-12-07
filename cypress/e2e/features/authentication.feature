@demo @regression @e2e
Feature: Sign in to OrangeHRM

  @AUTH-01 @smoke
  Scenario: Valid credentials open the protected Dashboard
    Given the login page is open
    When I sign in with the configured account
    Then the authenticated Dashboard is displayed

  @AUTH-02 @smoke
  Scenario: The configured username is rejected with an invalid password
    Given the login page is open
    When I submit the configured username with an invalid password
    Then the login page shows an invalid credentials error

  @AUTH-03
  Scenario: An unknown username is rejected with the configured password
    Given the login page is open
    When I submit an unknown username with the configured password
    Then the login page shows an invalid credentials error

  Scenario Outline: Login validates the missing fields
    Given the login page is open
    When I submit the login form with "<provided>" filled in
    Then the login form requires "<required>"

    @AUTH-04
    Examples: Both fields missing
      | provided | required           |
      | neither  | Username, Password |

    @AUTH-05
    Examples: Password missing
      | provided | required |
      | username | Password |

    @AUTH-06
    Examples: Username missing
      | provided | required |
      | password | Username |

  @AUTH-07
  Scenario: The Dashboard requires authentication
    Given the login page is open
    When I request the protected Dashboard
    Then the login page is displayed

  @AUTH-08 @sanity
  Scenario: Valid credentials recover from a rejected login
    Given the login page is open
    When I submit the configured username with an invalid password
    Then the login page shows an invalid credentials error
    When I sign in with the configured account
    Then the authenticated Dashboard is displayed
