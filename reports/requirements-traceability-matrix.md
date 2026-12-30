# Requirements Traceability Matrix (RTM)

## 1. Purpose

This document links user stories, acceptance criteria,
test cases and execution results to track requirements
coverage and identify coverage gaps.

## 2. Scope

| Attribute         | Value                                                                                                          |
| ----------------- | -------------------------------------------------------------------------------------------------------------- |
| Application       | SauceDemo                                                                                                      |
| Functional Areas  | User Authentication and Product Purchase                                                                       |
| User Stories      | [SWAG-101](../manual-testing/requirements/SWAG-101.md), [SWAG-102](../manual-testing/requirements/SWAG-102.md) |
| Document Version  | 1.2                                                                                                            |
| Execution Methods | Manual and Automated                                                                                           |
| Automation Tool   | Playwright with TypeScript                                                                                     |

## 3. Traceability Matrix

### 3.1 User Authentication — SWAG-101

| Acceptance Criterion ID | Test Scenario                  | Test Case ID                                                      | Manual Execution ID                                                       | Manual Result | Automated Result |
| ----------------------- | ------------------------------ | ----------------------------------------------------------------- | ------------------------------------------------------------------------- | ------------- | ---------------- |
| AC-01                   | Login with valid credentials   | [TC-001](../manual-testing/test-cases/TC-001_Valid_Login.md)      | [TC-001-EXEC-001](../manual-testing/execution-records/TC-001_EXEC-001.md) | Pass          | Pass             |
| AC-02                   | Login with an invalid password | [TC-002](../manual-testing/test-cases/TC-002_Invalid_Password.md) | [TC-002-EXEC-001](../manual-testing/execution-records/TC-002_EXEC-001.md) | Pass          | Pass             |
| AC-03                   | Login with an empty username   | [TC-003](../manual-testing/test-cases/TC-003_Empty_Username.md)   | [TC-003-EXEC-001](../manual-testing/execution-records/TC-003_EXEC-001.md) | Pass          | Pass             |
| AC-04                   | Login with an empty password   | [TC-004](../manual-testing/test-cases/TC-004_Empty_Password.md)   | [TC-004-EXEC-001](../manual-testing/execution-records/TC-004_EXEC-001.md) | Pass          | Pass             |
| AC-05                   | Password masking during entry  | [TC-005](../manual-testing/test-cases/TC-005_Password_Masking.md) | [TC-005-EXEC-001](../manual-testing/execution-records/TC-005_EXEC-001.md) | Pass          | N/A              |

TC-005 is retained for manual testing as documented in the
[Automation Suitability Assessment](automation-suitability-assessment.md).

### 3.2 Product Purchase — SWAG-102

| Acceptance Criterion ID | Test Scenario                                    | Test Case ID                                                          | Manual Result | Automated Result |
| ----------------------- | ------------------------------------------------ | --------------------------------------------------------------------- | ------------- | ---------------- |
| AC-01                   | View available products                          | [TC-006](../manual-testing/test-cases/TC-006_View_Products.md)        | N/A           | Pass             |
| AC-02                   | Add a product to the cart                        | [TC-007](../manual-testing/test-cases/TC-007_Add_Product_To_Cart.md)  | N/A           | Pass             |
| AC-03                   | Verify the selected product in the shopping cart | [TC-008](../manual-testing/test-cases/TC-008_Verify_Shopping_Cart.md) | N/A           | Pass             |
| AC-04                   | Access checkout                                  | [TC-009](../manual-testing/test-cases/TC-009_Access_Checkout.md)      | N/A           | Pass             |
| AC-05                   | Enter checkout information                       | Not yet mapped                                                        | —             | —                |
| AC-06                   | Review order details                             | Not yet mapped                                                        | —             | —                |
| AC-07                   | Complete order and verify confirmation           | Not yet mapped                                                        | —             | —                |

TC-006 to TC-009 were executed using automation as part
of the smoke test suite.

N/A indicates that the execution method was not selected
for the test case.

Not yet mapped indicates that a test case has not yet
been designed for the acceptance criterion.

### 3.3 Automated Test Implementation

| Automated Test Script                                                                      | Test Cases       |
| ------------------------------------------------------------------------------------------ | ---------------- |
| [authentication.spec.ts](../automation/playwright-typescript/tests/authentication.spec.ts) | TC-001 to TC-004 |
| [smoke.spec.ts](../automation/playwright-typescript/tests/smoke.spec.ts)                   | TC-006 to TC-009 |

Each automated test includes its test case ID in the test name.

TC-001 is reused in the
[Smoke Test Suite](../manual-testing/test-suites/TS-001_Smoke_Test_Suite.md).

### 3.4 Execution Reports

Execution results and evidence are available in:

- [Manual Test Summary Report](manual-test-summary-report.md)
- [Automated Test Summary Report](automated-test-summary-report.md)
- [Smoke Test Execution Report](smoke-test-execution-report.md)

## 4. Coverage Summary

| Measure                                            | SWAG-101 | SWAG-102 |
| -------------------------------------------------- | -------: | -------: |
| Acceptance criteria in scope                       |        5 |        7 |
| Acceptance criteria mapped to test cases           |        5 |        4 |
| Acceptance criteria exercised                      |        5 |        4 |
| Acceptance criteria without test cases             |        0 |        3 |
| Overall mapping coverage                           |     100% |    57.1% |
| Overall execution coverage                         |     100% |    57.1% |
| Acceptance criteria selected for manual testing    |        5 |        0 |
| Acceptance criteria exercised manually             |        5 |        0 |
| Manual execution coverage within selected scope    |     100% |      N/A |
| Acceptance criteria selected for automated testing |        4 |        4 |
| Acceptance criteria exercised automatically        |        4 |        4 |
| Automated execution coverage within selected scope |     100% |     100% |

### 4.1 Metric Definitions and Calculations

| Metric                       | Definition                                                                                   | SWAG-101             | SWAG-102              |
| ---------------------------- | -------------------------------------------------------------------------------------------- | -------------------- | --------------------- |
| Overall Mapping Coverage     | Percentage of defined acceptance criteria mapped to test cases.                              | (5 / 5) × 100 = 100% | (4 / 7) × 100 = 57.1% |
| Overall Execution Coverage   | Percentage of defined acceptance criteria exercised through testing.                         | (5 / 5) × 100 = 100% | (4 / 7) × 100 = 57.1% |
| Manual Execution Coverage    | Percentage of acceptance criteria selected for manual testing that were exercised manually.  | (5 / 5) × 100 = 100% | N/A                   |
| Automated Execution Coverage | Percentage of acceptance criteria selected for automation that were exercised automatically. | (4 / 4) × 100 = 100% | (4 / 4) × 100 = 100%  |

Coverage is calculated separately for each user story.

Acceptance criteria exercised through both manual and
automated testing are counted only once in overall
execution coverage.
