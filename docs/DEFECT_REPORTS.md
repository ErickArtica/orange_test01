# Defect reports

## QA-BASE-001 · My Info scenario stops at undefined credential step

**Status** Reproduced in the pre-upgrade baseline. Fixed in the upgrade.

| Field               | Detail                                                                                                                                                |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| Severity / priority | Major for the test suite / P1                                                                                                                         |
| Environment         | Cypress 13.7.3, headless Electron 118, Windows, local OrangeHRM                                                                                       |
| Preconditions       | Install the original lockfile and point Cypress at the local instance.                                                                                |
| Steps               | Run the original My Info scenario and reach the credential-entry step.                                                                                |
| Expected            | The step definition resolves and the scenario continues to authentication.                                                                            |
| Actual              | Cypress reports `Step implementation missing` for the two-string credential step. There was no employee modification.                                 |
| Evidence            | The original feature failed one scenario with exit 1. See the [audit](AUDIT.md) and [validation](VALIDATION.md).                                      |
| Verification        | The upgraded feature reuses the authentication steps and validates Personal Details with the current profile. Local changes use a synthetic employee. |

## QA-BASE-002 · Default npm test exits before Cypress starts

**Status** Reproduced in the pre-upgrade baseline. Fixed in the upgrade.

| Field               | Detail                                                                                                  |
| ------------------- | ------------------------------------------------------------------------------------------------------- |
| Severity / priority | Major for automation entry point / P1                                                                   |
| Preconditions       | Open the original repository checkout.                                                                  |
| Steps               | Run `npm test`.                                                                                         |
| Expected            | Cypress executes the applicable suite and returns the suite status.                                     |
| Actual              | npm prints `Error: no test specified` and exits 1 before discovering specs.                             |
| Verification        | The upgraded `npm test` launches Chrome, generates Cucumber output, and propagates Cypress exit status. |

## EXAMPLE-001 · Employee appears in the list after successful deletion

**Status** Example only. This product defect was not observed in validation.

| Field                        | Detail                                                                                      |
| ---------------------------- | ------------------------------------------------------------------------------------------- |
| Proposed severity / priority | Major / P1                                                                                  |
| Environment                  | Isolated OrangeHRM Starter with an administrator session                                    |
| Preconditions                | Create a synthetic employee and note its unique ID.                                         |
| Steps                        | Search PIM by the ID, delete the matching row, and search again by the same ID.             |
| Expected                     | The list displays `No Records Found` and the ID is absent from the employee collection.     |
| Hypothetical actual          | The interface confirms deletion and still lists the same employee ID.                       |
| Evidence to collect          | Timestamp, screenshot of the filtered table, returned status and response for the exact ID. |
| Related case                 | PIM-11                                                                                      |
