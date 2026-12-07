# Initial audit

Date: 2026-12-07. Baseline: the pre-upgrade `main` branch.
The four baseline commits remain in the rewritten history. The original source
is retained in a private local backup.

| Check                                                                    | Observed result                                                                                                                                                              |
| ------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm ci --no-audit --no-fund`                                            | Exit 0, 599 packages installed. npm reported deprecated packages, including the old Cucumber and core-js libraries.                                                          |
| `npm test`                                                               | Exit 1. The script prints `Error: no test specified` without starting Cypress.                                                                                               |
| `npm audit --json`                                                       | Registry reported 32 findings in the baseline lockfile (2 low, 11 moderate, 11 high, 8 critical).                                                                            |
| `npx --no-install cypress run --spec cypress/e2e/features/login.feature` | Exit 0 on the shared demo, Cypress 13.7.3 / headless Electron 118. One scenario passed. The scenario stopped at the click and did not assert the protected URL or Dashboard. |

The original My Info scenario ran separately from a detached checkout on the
local OrangeHRM instance. It failed with exit 1 at the undefined two-string
credential step. Cypress captured a failure screenshot before the test issued
any employee update or attachment upload.

## Repository findings

- The lockfile pinned Cypress 13.7.3, `cypress-cucumber-preprocessor` 4.3.1 and
  `cypress-commands` 3.0.0. The support files contained generated examples and
  no implementation depended on `cypress-commands`.
- Two feature files contained one scenario each. Both carried `@focus`.
  My Info called a two-string credential step that was commented out. The
  available login step expected a data table. My Info also attempted to upload
  an attachment to the shared account and had no persistence assertion.
- My Info mapped unrelated controls through broad selectors and `.eq()`,
  bypassed actionability for some interactions, and assumed a fixed form and
  date format. The fixture and sample support files did not exercise behavior.
- There was no README, test plan, linting, workflow, or configured test report.

## Source and history review

The original Gherkin contains a full name and personal-looking identifiers,
license data and birth date. Their provenance is unverified. The login values
match the published demo credentials. The tracked PDF is an unrelated 11-page
HTML tutorial with author metadata. The previously deleted download artifact
is a 2.7 MB Chromium CRX v3 package containing three model files. Git commit
metadata also contains an email address. New commits use the account's GitHub
noreply address.

The tracked text across all four commits was reviewed, including a pattern
search for private-key headers, GitHub tokens, AWS access key IDs and secret
assignments. No matching private credentials were identified. The sanitized
history excludes the original binaries and personal-looking test values. The
previous history remains in a private backup.

See [validation](VALIDATION.md) for the complete baseline rerun and the final
suite results.
