@demo @regression @e2e
Feature: Find modules from the Dashboard

  Background:
    Given I am signed in

  @NAV-01 @smoke
  Scenario: The Dashboard displays key widgets
    Then the Dashboard displays "Quick Launch" and "My Actions"

  @NAV-02
  Scenario: The Directory opens from the sidebar
    When I open "Directory" from the sidebar
    Then the Directory page is displayed

  @NAV-03 @sanity
  Scenario: Sidebar search matches modules regardless of letter case
    When I search the sidebar for "dIrEcToRy"
    Then only the "Directory" module is listed

  @NAV-04
  Scenario: Sidebar search can return no modules
    When I search for an unlisted module
    Then no sidebar module is listed

  @NAV-05
  Scenario: Clearing sidebar search restores the available modules
    When I search for an unlisted module
    Then no sidebar module is listed
    When I clear the sidebar search
    Then the "Dashboard" and "PIM" sidebar links are visible
