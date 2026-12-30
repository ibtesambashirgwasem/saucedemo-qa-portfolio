# Smoke Test Execution Report

## 1. Execution Identification

| Attribute            | Value                                                              |
| -------------------- | ------------------------------------------------------------------ |
| Test Suite           | [TS-001](../manual-testing/test-suites/TS-001_Smoke_Test_Suite.md) |
| Application          | SauceDemo                                                          |
| Testing Method       | Automated                                                          |
| Automation Framework | Playwright                                                         |
| Browser Project      | Chromium                                                           |
| Execution Date       | December 26, 2026                                                  |
| Executed By          | Ibtesam Bashir Gwasem                                              |

## 2. Execution Command

The smoke test suite was executed using:

    npm run test:smoke

## 3. Test Execution Results

| Test Case | Description                                      | Status |
| --------- | ------------------------------------------------ | ------ |
| TC-001    | Login with valid credentials                     | Pass   |
| TC-006    | View available products                          | Pass   |
| TC-007    | Add a product to the cart                        | Pass   |
| TC-008    | Verify the selected product in the shopping cart | Pass   |
| TC-009    | Access checkout                                  | Pass   |

## 4. Execution Summary

| Measure   | Result |
| --------- | -----: |
| Planned   |      5 |
| Executed  |      5 |
| Passed    |      5 |
| Failed    |      0 |
| Flaky     |      0 |
| Skipped   |      0 |
| Pass Rate |   100% |

**Overall Smoke Test Suite Status:** Pass

All five selected smoke tests passed.
No defects were identified during this execution.

## 5. Execution Evidence

![Smoke test execution results](../automation/playwright-typescript/evidence/TS-001_Smoke_Chromium_2026-12-26.png)
