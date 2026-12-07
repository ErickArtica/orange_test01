# OrangeHRM QA test plan

## Objective and scope

Verify that an administrator can authenticate, reach protected screens, navigate to the right employee profile, and safely complete the core employee lifecycle. Check negative inputs and boundaries with observable outcomes. The 36 executable cases in the [test matrix](TEST_CASES.md) map to unique Gherkin case IDs.

| Area                     | Cases      | Risk addressed                                                                    |
| ------------------------ | ---------- | --------------------------------------------------------------------------------- |
| Authentication           | AUTH-01–08 | Access denied or granted incorrectly, incomplete validation, inability to recover |
| Dashboard and navigation | NAV-01–05  | Missing or inaccessible modules and incorrect sidebar filtering                   |
| Profile                  | INFO-01–06 | Wrong profile context, missing sections, loss of saved values, malformed input    |
| Employee management      | PIM-01–11  | Incorrect searches, duplicate IDs, invalid names, failed creation or deletion     |
| Logout                   | OUT-01–03  | Previously protected routes remain usable, new sessions cannot start              |
| Employee REST API        | API-01–03  | Unauthorized access, incorrect ID filtering or resource data                      |

## Environments and suites

| Selection  | Demo | Local | Purpose                                                               |
| ---------- | ---: | ----: | --------------------------------------------------------------------- |
| All        |   25 |    36 | Every applicable scenario                                             |
| Smoke      |    6 |     6 | Critical paths that establish basic availability                      |
| Sanity     |    4 |     6 | Focused checks for changes to navigation, auth, profile, and PIM      |
| Regression |   25 |    36 | All tagged checks, including local API contracts when enabled         |
| E2E        |   25 |    33 | Browser flows with real application responses                         |
| API        |    — |     3 | Session enforcement, exact employee search, personal-details response |

Suite memberships overlap intentionally. The public demo and local lab share the safe scenarios. The eleven local-only cases require the isolated instance. Test targets are set before discovery and cross-checked by local hooks. CI runs the complete 36-case regression in a fresh lab. A separate, manually triggered workflow runs the 25-case shared demo suite.

## Data and oracle

- The published demo account is used for demo authentication. Its profile values and record counts may change. Scenarios assert field presence, route identity, or narrowly filtered results without asserting a shared person's name.
- Local setup uses a synthetic administrator. A case that needs an employee reserves a unique 10-character ID, then creates that record through the UI when creation is under test or through the real API when creation is setup.
- The Cucumber `After` hook checks the ID and expected name fields before deleting the matching test record. The hook verifies the ID is absent after deletion. An interrupted Cypress process can leave a record in the disposable lab.
- Oracles include a protected URL with an authenticated header, field-scoped errors, an empty table following the matching search response, exact target ID within a row, values after a reload, and HTTP status plus selected response fields.
- A case starts from a fresh page context. Authenticated scenarios can restore a Cypress session and validate it against the protected Dashboard. Login and logout behaviors under test still use the UI.

## Entry and exit criteria

Entry requires a successful `npm ci`, a supported Chrome installation, a reachable target, and the expected administrator permissions. Local data tests require the Docker lab or an equivalent isolated loopback instance.

Exit requires lint and formatting checks, a complete run for each applicable target, documented failures or exclusions, browsable HTML, and a screenshot for an observed failing browser case. A failed Cypress run sets a nonzero CI exit status. Track demo availability issues separately from a scenario assertion that disagrees with observed behavior.

## Out of scope

Attachment uploads, forgotten-password email delivery, non-admin role authorizations, mobile/responsive behavior, accessibility conformance, load testing, and OrangeHRM commercial modules. The REST checks cover the Starter employee resources used by the framework.
