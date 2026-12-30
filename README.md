# SauceDemo QA Testing

## About the project

I tested the SauceDemo website through manual testing,
exploratory testing and automated testing using Playwright.
I also integrated my automated tests into a CI pipeline
using GitHub Actions to automatically run tests and
generate reports when changes are pushed to GitHub.

Website: https://www.saucedemo.com/

## Test cases

| Test ID | Test case                               | Execution method     |
| ------- | --------------------------------------- | -------------------- |
| TC-001  | Login with valid credentials            | Manual and automated |
| TC-002  | Login with an invalid password          | Manual and automated |
| TC-003  | Login with an empty username            | Manual and automated |
| TC-004  | Login with an empty password            | Manual and automated |
| TC-005  | Password masking                        | Manual               |
| TC-006  | View available products                 | Automated            |
| TC-007  | Add a product to the cart               | Automated            |
| TC-008  | Verify the selected product in the cart | Automated            |
| TC-009  | Access checkout                         | Automated            |

## What I tested

- Valid and invalid login.
- Required fields and password masking.
- Product listing and shopping cart.
- Accessing checkout.
- Automated smoke testing of key user flows.
- Exploratory testing using the problem_user account.

## Test results

- Manual testing: 5 out of 5 tests passed.
- Automated authentication testing: 4 out of 4 tests passed.
- Automated smoke testing: 5 out of 5 tests passed.
- Exploratory testing: 5 defects documented.
- 3 of the 5 defects were reported in Jira.

Automated tests were executed using Chromium.
TC-001 was included in both automated test runs.

![Authentication results](automation/playwright-typescript/evidence/authentication-chromium-2026-12-25.png)

![Smoke test results](automation/playwright-typescript/evidence/TS-001_Smoke_Chromium_2026-12-26.png)

## Continuous Integration

I used GitHub Actions to automatically run my Playwright
tests and generate a test report when changes are pushed
to GitHub.

The 8 automated tests were executed across 3 browsers,
resulting in 24 test executions (8 × 3).

- Browsers tested: Chromium, Firefox and WebKit.
- Passed: 24 out of 24.
- Failed: 0.
- Pass rate: 100%.
- Test execution time: 26.4 seconds.

![GitHub Actions results](automation/playwright-typescript/evidence/GitHub_Actions_Cross_Browser_Results.png)

## How to run

Node.js and npm are required.

1. Open a terminal in the main project folder and navigate to
   the automation folder.

   ```powershell
   cd automation/playwright-typescript
   ```

2. Install dependencies.

   ```powershell
   npm ci
   ```

3. Install Chromium.

   ```powershell
   npx playwright install chromium
   ```

4. Run the automated tests.

   ```powershell
   npx playwright test --project=chromium
   ```

5. View the test report.

   ```powershell
   npx playwright show-report
   ```

## Test evidence

- [Manual testing and defect screenshots](manual-testing/evidence/)
- [Automated testing screenshots](automation/playwright-typescript/evidence/)
- [Jira defect list](manual-testing/evidence/Jira_Defect_List.png)
- [Jira Kanban board](manual-testing/evidence/Jira_Kanban_Board.png)

## Test documentation

- [Requirements](manual-testing/requirements/)
- [Test cases](manual-testing/test-cases/)
- [Test suites](manual-testing/test-suites/)
- [Execution records](manual-testing/execution-records/)
- [Exploratory testing](manual-testing/exploratory-testing/)
- [Defect reports](manual-testing/defect-reports/)
- [Automation](automation/playwright-typescript/)

## Reports

- [Manual Test Summary Report](reports/manual-test-summary-report.md)
- [Automated Test Summary Report](reports/automated-test-summary-report.md)
- [Smoke Test Execution Report](reports/smoke-test-execution-report.md)
- [Automation Suitability Assessment](reports/automation-suitability-assessment.md)
- [Requirements Traceability Matrix](reports/requirements-traceability-matrix.md)
- [Jira Defect Tracking](reports/Jira_Defect_Tracking.md)

## Tools used

- **Playwright (TypeScript)** — Test automation.
- **Jira** — Defect reporting and tracking.
- **GitHub Actions** — Continuous Integration.

## Author

Ibtesam Bashir
