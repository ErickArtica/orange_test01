# OrangeHRM QA Automation Portfolio

Lab regression [![Lab regression status](https://github.com/ErickArtica/orange_test01/actions/workflows/qa.yml/badge.svg?branch=main)](https://github.com/ErickArtica/orange_test01/actions/workflows/qa.yml) · Shared demo [![Shared demo status](https://github.com/ErickArtica/orange_test01/actions/workflows/demo.yml/badge.svg?branch=main)](https://github.com/ErickArtica/orange_test01/actions/workflows/demo.yml)

A practical QA automation project for OrangeHRM Starter. It exercises authentication, navigation, employee profiles, and PIM through the browser, with focused REST API checks and synthetic employee workflows on an isolated instance.

## Stack

| Component                                  | Role                                          |
| ------------------------------------------ | --------------------------------------------- |
| JavaScript and Node.js 24 LTS              | Test and configuration code                   |
| Cypress 16 and Chrome                      | Browser automation and REST requests          |
| Gherkin and Badeball Cucumber Preprocessor | Executable scenarios, suite tags, and reports |
| esbuild and Page Object Model              | Spec bundling and UI abstraction              |
| ESLint and Prettier                        | Static checks and code formatting             |
| Docker Compose                             | Optional loopback-only OrangeHRM Starter lab  |

## Run the shared demo suite

Install [Node.js](https://nodejs.org/en/download) and Google Chrome. The version in `.node-version` matches CI. Node.js 22.18+ is also accepted within Node 22. From this repository:

```bash
npm ci
npm test
```

Cypress uses headless Chrome and the official shared demo by default. It uses the login values the demo publishes on its login screen. The 25 demo scenarios authenticate, browse and search, open and cancel forms, and log out. Employee writes and direct REST checks require the local target.

| Command                                 | Selection                                                       |
| --------------------------------------- | --------------------------------------------------------------- |
| `npm test`                              | All scenarios for the selected target                           |
| `npm run test:smoke`                    | Critical sign-in, Dashboard, profile, PIM, and logout checks    |
| `npm run test:sanity`                   | Focused checks for recent changes to key workflows              |
| `npm run test:regression`               | Full tagged regression set for the target                       |
| `npm run test:e2e`                      | Browser journeys, including employee writes on the local target |
| `npm run test:api`                      | REST checks on the local target                                 |
| `npm run test:open`                     | Interactive Cypress runner with all scenarios for the target    |
| `npm run lint` / `npm run format:check` | Static checks                                                   |

To run a single feature, use `npm test -- --spec cypress/e2e/features/authentication.feature`. To change the browser for an individual run, use the Cypress CLI, for example `npx cypress run --browser edge --posix-exit-codes`.

## Run the local lab

The [lab setup](docs/LOCAL_LAB.md) starts OrangeHRM Starter 5.9.1 and MariaDB on a loopback port. After creating an administrator with synthetic details, set the target and credentials in your shell. For PowerShell:

```powershell
$env:ORANGEHRM_TARGET = 'local'
$env:ORANGEHRM_USERNAME = '<your local admin username>'
$env:ORANGEHRM_PASSWORD = '<your local admin password>'
npm test
```

On Bash, export the same variables with `export NAME=value`. The default local URL is `http://127.0.0.1:18765/web/index.php`. Set `ORANGEHRM_BASE_URL` if your loopback port or application path differs. Full local mode selects all 36 scenarios. Use a fresh shell for the default demo mode.

## Architecture

```mermaid
flowchart LR
    A["npm scripts and CI"] --> B["Cypress config and target selection"]
    B --> C["Badeball and esbuild"]
    C --> D["Gherkin features and tags"]
    D --> E["JavaScript step definitions"]
    E --> F["Page objects and UI assertions"]
    E --> G["Session and synthetic data helpers"]
    G --> H["Employee REST client"]
    F --> I["OrangeHRM"]
    H --> I
    C --> J["Cucumber HTML and NDJSON"]
    B --> K["Failure screenshots"]
```

Features describe behavior in English. Steps translate each business action into Cypress commands and keep expectations visible. Page objects collect UI selectors and reusable actions. Session and API helpers handle authenticated setup, local seed data, and cleanup. Locators prefer stable input names and scoped visible labels. The framework observes real responses to synchronize search and writes and uses Cypress retryable assertions for the rendered UI. Retries are disabled so failures stay visible.

## Reports

Completed headless runs write Cucumber results to `reports/cucumber.html` and `reports/cucumber.ndjson`. Cypress records failure screenshots in `reports/screenshots/`. Archive the reports before running another suite if you need to retain each run. After a runner crash, check the terminal output and the report timestamp before using the HTML.

[Lab regression](.github/workflows/qa.yml) provisions a fresh OrangeHRM lab and runs all 36 cases on pushes to `main` or `feature/**`, pull requests, and manual dispatch. [Shared demo checks](.github/workflows/demo.yml) run all 25 demo cases on demand in a separate workflow. The shared site can return application errors or change module availability. Each workflow reports its own outcome and uploads an `orangehrm-lab-*` or `orangehrm-demo-*` artifact with the HTML report, NDJSON, logs, and available screenshots. Repository access is needed to view private workflow results and badges.

## QA documentation

- [Initial audit](docs/AUDIT.md)
- [Test plan and coverage strategy](docs/TEST_PLAN.md)
- [Traceable test case matrix](docs/TEST_CASES.md)
- [Defect reports and examples](docs/DEFECT_REPORTS.md)
- [Validation results and limitations](docs/VALIDATION.md)
- [Interview guide in Spanish](docs/INTERVIEW_GUIDE_ES.md)

The public demo is shared and can change between runs. The browser coverage uses an administrator and the English UI. Local mutation scenarios cover selected employee and profile behavior. Attachments, email delivery, role-based permissions, mobile browsers, and broad API coverage are outside the current scope.
