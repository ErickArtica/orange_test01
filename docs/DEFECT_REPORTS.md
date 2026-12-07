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

## QA-STAB-001 · PIM-03 occasionally misses the empty list state in the shared demo

**Status** Open. The failure is documented as a stability incident pending reproduction and root-cause confirmation.

**Observed behavior.** On December 7, 2026, PIM-03 (Reset clears the employee ID filter) searched the shared demo with a synthetic employee ID. Cypress observed HTTP 200 for the matching request. The browser did not display `No Records Found` within the assertion timeout, so the scenario failed before it reached the Reset action. The demo workflow finished with 24 of 25 cases passed. The controlled lab passed all 36 cases on the same test commit, including PIM-03. [Shared demo run](https://github.com/ErickArtica/orange_test01/actions/runs/47862600496) · [Controlled lab run](https://github.com/ErickArtica/orange_test01/actions/runs/47862598009)

**Follow-up evidence.** A separate read-only browser probe using another synthetic ID received HTTP 200 with zero records and displayed `No Records Found`. The failed run's Cucumber report, log, and screenshot were preserved. The original failure does not establish what the API response body contained. [Demo failure artifact](https://github.com/ErickArtica/orange_test01/actions/runs/47862600496/artifacts/16079396403)

**Hypothesis.** The filtered response and the rendered list may have become out of sync. Changes in shared demo state or the order of concurrent list requests could also explain the observation. The HTTP status confirms that a response arrived. Its content and the order of updates during the failure remain unverified.

**Confirmation criteria.** Reproduce the failure with a synthetic ID and record the response count, relevant list request order, and visible table state for the same attempt. Check whether the failure reproduces on the controlled instance. Coverage and assertions are unchanged.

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
