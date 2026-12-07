# Validation evidence

Validation date: 2026-12-07. The test runs used Windows, Node.js 24.23.0, npm 10.9.2, Cypress 16.5.0 and headless Chrome 158. The local runs used OrangeHRM Starter 5.9.1 and MariaDB 10.11.20 from the repository's Compose file, with the web endpoint bound to loopback and a synthetic administrator created with OrangeHRM's installer.

## Original checkout

| Check                    | Target          | Passed | Failed | Exit | Result                                                                       |
| ------------------------ | --------------- | -----: | -----: | ---: | ---------------------------------------------------------------------------- |
| Original `npm test`      | —               |      0 |      0 |    1 | The placeholder script stopped before Cypress started.                       |
| Original login feature   | Shared demo     |      1 |      0 |    0 | Cypress 13.7.3 / Electron 118. The original check ended at the submit click. |
| Original My Info feature | Local OrangeHRM |      0 |      1 |    1 | Cypress stopped on the undefined credential step and captured a screenshot.  |

The original suite never submitted employee changes to the demo. Its baseline checkout and the newer branch were tested independently.

## Final suite runs

| Target      | Selection  | Passed | Failed | Skipped in selection | Excluded by scope or tag | Exit |
| ----------- | ---------- | -----: | -----: | -------------------: | -----------------------: | ---: |
| Shared demo | All        |     25 |      0 |                    0 |                       11 |    0 |
| Shared demo | Smoke      |      6 |      0 |                    0 |                       30 |    0 |
| Shared demo | Sanity     |      4 |      0 |                    0 |                       32 |    0 |
| Shared demo | Regression |     25 |      0 |                    0 |                       11 |    0 |
| Shared demo | E2E        |     25 |      0 |                    0 |                       11 |    0 |
| Local lab   | All        |     36 |      0 |                    0 |                        0 |    0 |
| Local lab   | Smoke      |      6 |      0 |                    0 |                       30 |    0 |
| Local lab   | Sanity     |      6 |      0 |                    0 |                       30 |    0 |
| Local lab   | Regression |     36 |      0 |                    0 |                        0 |    0 |
| Local lab   | E2E        |     33 |      0 |                    0 |                        3 |    0 |
| Local lab   | API        |      3 |      0 |                    0 |                       33 |    0 |

Excluded cases are counted against the 36-case inventory. The demo omits 11 local-only cases by design. The selected cases were reconciled with the Cucumber event stream and the recorded process status.

## Reproducibility and checks

- Clean `npm ci` succeeded in the feature working directory and an independent detached checkout. Each installed 361 packages and the registry reported zero known advisories at validation time. The baseline lockfile reported 32 findings.
- The tooling uses Cypress 16.5.0, Badeball 28.0.1 and esbuild. Node 24 is the validation and CI version. The compatibility range also accepts Node 22.18+. The `glob` and `minimatch` resolutions address advisories in the preprocessor's dependency tree. The locked versions were exercised by both browser targets. [Cypress compatibility](https://docs.cypress.io/app/get-started/install-cypress) · [Badeball project](https://github.com/badeball/cypress-cucumber-preprocessor) · [Node.js 24 LTS](https://nodejs.org/en/blog/migrations/v22-to-v24)
- ESLint, Prettier, `git diff --check`, and `actionlint` 1.7.12 passed. The Gherkin pickles and QA matrix contain the same 36 unique case IDs. Target checks reject local mode against the public hostname, missing local credentials, and API selection for the public target.
- The local setup was reproduced with the committed Compose file and the official `install:on-new-database` CLI. API paths used by the suite were confirmed from browser traffic, the local API responses, and the pinned OrangeHRM source. After all local suites, the database contained one active employee, the synthetic administrator, and zero active employees with generated test IDs. [PIM routes in OrangeHRM 5.9.1](https://github.com/orangehrm/orangehrm/blob/v5.9.1/src/plugins/orangehrmPimPlugin/config/routes.yaml)
- The GitHub Actions workflow passed static validation. A Bash failure probe confirmed that `pipefail` preserves the failure status through `tee`. A real local test failure also propagated Cypress exit 1 and generated both the HTML report and an attached PNG. A hosted run and artifact upload require the workflow to be published on GitHub.

## Failures observed during development and verification

- The initial demo run hit an application promise rejection during logout. The OrangeHRM code can reject a pending dashboard API request after its session expires. Logout now waits for the Dashboard widgets to finish loading before ending the session. The tests continue to surface application exceptions. [OrangeHRM 5.9.1 API service](https://github.com/orangehrm/orangehrm/blob/v5.9.1/src/client/src/core/util/services/api.service.ts)
- The first local full run passed 35 of 36. PIM-11 timed out locating the confirm button in the wrong container. The screenshot identified the actual dialog. A focused rerun passed all nine employee management and logout cases. The first failed report, log and screenshot remain in `reports/evidence-local-first/`.
- The first attempt at target filtering used Cypress 16's private `env` for Badeball tags. The tag configuration now uses `expose`, and demo discovery excludes the local feature directory. During diagnosis the local-only hook rejected the mismatched target before any local API or write step ran.
- One clean Windows demo smoke run lost the Chrome DevTools connection before launching My Info. It passed the five cases already run and Cypress exited 1. The failed launch is visible in the smoke browser-abort log. The retry was run as a separate command, with Cypress scenario retries still disabled.

## Report locations

Local evidence is saved under the ignored `reports/validation/` directory. Each completed suite directory contains its console log, exit code, Cucumber HTML and Cucumber NDJSON. The first normal failed run includes an HTML report, an embedded screenshot attachment in the NDJSON and the PNG that Cypress saved.

## Limitations

The shared demo can reset data or respond slowly and is outside this project's control. The local lab uses Administrator access and synthetic data. Test runs exercised Chrome, the English interface, and the covered OrangeHRM Starter version. Cross-browser equivalence, other roles, attachment uploads and email delivery remain outside the tested scope. A runner crash can prevent Cucumber from finalizing HTML, with the console log still available for diagnosis. The sanitized history excludes the historical personal-looking test values and third-party attachment.
