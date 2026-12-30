# Automated Test Summary Report

## 1. Purpose

This report summarizes the automated test execution results,
requirements coverage and identified defects.

## 2. Testing Scope

| Attribute        | Value                                                  |
| ---------------- | ------------------------------------------------------ |
| Application      | SauceDemo                                              |
| Functional Area  | User Authentication                                    |
| User Story       | [SWAG-101](../manual-testing/requirements/SWAG-101.md) |
| Testing Method   | Automated Testing                                      |
| Test Type        | Functional Testing                                     |
| Executed By      | Ibtesam Bashir Gwasem                                  |
| Document Version | 1.0                                                    |

### 2.1 Test Basis

The automated tests were developed based on the test case
specifications TC-001 to TC-004.

### 2.2 Tested Scenarios

- Login with valid credentials.
- Login with an invalid password.
- Login with an empty username.
- Login with an empty password.

TC-005 (Password masking during entry) was retained
as a manual test because it requires visual observation
of password masking as each character is entered.

The automation decisions are documented in the
[Automation Suitability Assessment](automation-suitability-assessment.md).

## 3. Test Environment

| Attribute                 | Value                            |
| ------------------------- | -------------------------------- |
| Application URL           | https://www.saucedemo.com/       |
| Application Environment   | Public demonstration environment |
| Application Version/Build | Not available                    |
| Device                    | Dell Laptop                      |
| System Type               | x64-based PC                     |
| Operating System          | Microsoft Windows 11 Home        |
| OS Version                | 10.0.26300                       |
| OS Build                  | 26300                            |
| Automation Framework      | Playwright                       |
| Programming Language      | TypeScript                       |
| Browser Project           | Chromium                         |
| Execution Date            | December 25, 2026                |

### 3.1 Automation Files

| File                                                                                       | Description                               |
| ------------------------------------------------------------------------------------------ | ----------------------------------------- |
| [LoginPage.ts](../automation/playwright-typescript/pages/LoginPage.ts)                     | Login page locators and reusable methods. |
| [authentication.spec.ts](../automation/playwright-typescript/tests/authentication.spec.ts) | Automated authentication test cases.      |
| [playwright.config.ts](../automation/playwright-typescript/playwright.config.ts)           | Playwright configuration.                 |

## 4. Test Execution Results

### 4.1 Individual Test Results

| Test Case | Description                    | Browser Project | Status |
| --------- | ------------------------------ | --------------- | ------ |
| TC-001    | Login with valid credentials   | Chromium        | Pass   |
| TC-002    | Login with an invalid password | Chromium        | Pass   |
| TC-003    | Login with an empty username   | Chromium        | Pass   |
| TC-004    | Login with an empty password   | Chromium        | Pass   |

### 4.2 Execution Summary

| Measure  | Number of Test Cases |
| -------- | -------------------: |
| Planned  |                    4 |
| Executed |                    4 |
| Passed   |                    4 |
| Failed   |                    0 |
| Flaky    |                    0 |
| Skipped  |                    0 |

### 4.3 Test Execution Metrics

| Metric                    | Definition                                           | Formula                    | Calculation   | Result |
| ------------------------- | ---------------------------------------------------- | -------------------------- | ------------- | -----: |
| Execution Completion Rate | Percentage of planned test cases that were executed. | (Executed / Planned) × 100 | (4 / 4) × 100 |   100% |
| Pass Rate                 | Percentage of executed test cases that passed.       | (Passed / Executed) × 100  | (4 / 4) × 100 |   100% |
| Failure Rate              | Percentage of executed test cases that failed.       | (Failed / Executed) × 100  | (0 / 4) × 100 |     0% |

## 5. Requirements Coverage and Traceability

| Measure                                          | Result |
| ------------------------------------------------ | -----: |
| Acceptance criteria in automation scope          |      4 |
| Acceptance criteria mapped to automated tests    |      4 |
| Acceptance criteria exercised by automated tests |      4 |
| Acceptance criteria automated mapping coverage   |   100% |
| Acceptance criteria automated execution coverage |   100% |

The reported coverage applies only to the acceptance
criteria selected for automated testing.

Detailed traceability information is available in the
[Requirements Traceability Matrix](requirements-traceability-matrix.md).

The execution results apply to the four authentication
scenarios tested using Chromium.

## 6. Defect Summary

| Measure            | Result |
| ------------------ | -----: |
| Defects Identified |      0 |
| Defects Reported   |      0 |

No defects were identified during this automated test run.

## 7. Test Evidence

The following screenshot shows the automated test execution
results in the Playwright HTML report.

![Authentication automated test execution results](../automation/playwright-typescript/evidence/authentication-chromium-2026-12-25.png)
