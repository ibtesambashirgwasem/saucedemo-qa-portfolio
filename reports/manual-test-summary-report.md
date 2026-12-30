# Manual Test Summary Report

## 1. Purpose

This report summarizes the manual test execution results,
requirements coverage and identified defects.

## 2. Testing Scope

| Attribute        | Value                                                  |
| ---------------- | ------------------------------------------------------ |
| Application      | SauceDemo                                              |
| Functional Area  | User Authentication                                    |
| User Story       | [SWAG-101](../manual-testing/requirements/SWAG-101.md) |
| Testing Method   | Manual Testing                                         |
| Test Type        | Functional Testing                                     |
| Executed By      | Ibtesam Bashir Gwasem                                  |
| Document Version | 1.0                                                    |

### 2.1 Test Basis

The test cases were designed based on the user story
SWAG-101 and its five acceptance criteria.

### 2.2 Tested Scenarios

- Login with valid credentials.
- Login with an invalid password.
- Login with an empty username.
- Login with an empty password.
- Password masking during entry.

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
| Browser                   | Google Chrome                    |
| Browser Version           | 159.0.8154.113 (64-bit)          |
| Execution Period          | December 21–22, 2026             |

All five test cases were executed using the same
recorded test environment.

## 4. Test Execution Results

### 4.1 Individual Test Results

| Test Case | Description                    | Execution Record                                                          | Status |
| --------- | ------------------------------ | ------------------------------------------------------------------------- | ------ |
| TC-001    | Login with valid credentials   | [TC-001-EXEC-001](../manual-testing/execution-records/TC-001_EXEC-001.md) | Pass   |
| TC-002    | Login with an invalid password | [TC-002-EXEC-001](../manual-testing/execution-records/TC-002_EXEC-001.md) | Pass   |
| TC-003    | Login with an empty username   | [TC-003-EXEC-001](../manual-testing/execution-records/TC-003_EXEC-001.md) | Pass   |
| TC-004    | Login with an empty password   | [TC-004-EXEC-001](../manual-testing/execution-records/TC-004_EXEC-001.md) | Pass   |
| TC-005    | Password masking during entry  | [TC-005-EXEC-001](../manual-testing/execution-records/TC-005_EXEC-001.md) | Pass   |

### 4.2 Execution Summary

| Measure      | Number of Test Cases |
| ------------ | -------------------: |
| Planned      |                    5 |
| Executed     |                    5 |
| Passed       |                    5 |
| Failed       |                    0 |
| Blocked      |                    0 |
| Not Executed |                    0 |

### 4.3 Test Execution Metrics

| Metric                    | Definition                                           | Formula                    | Calculation   | Result |
| ------------------------- | ---------------------------------------------------- | -------------------------- | ------------- | -----: |
| Execution Completion Rate | Percentage of planned test cases that were executed. | (Executed / Planned) × 100 | (5 / 5) × 100 |   100% |
| Pass Rate                 | Percentage of executed test cases that passed.       | (Passed / Executed) × 100  | (5 / 5) × 100 |   100% |
| Failure Rate              | Percentage of executed test cases that failed.       | (Failed / Executed) × 100  | (0 / 5) × 100 |     0% |

## 5. Requirements Coverage and Traceability

| Measure                                              | Result |
| ---------------------------------------------------- | -----: |
| Acceptance criteria in scope                         |      5 |
| Acceptance criteria mapped to test cases             |      5 |
| Acceptance criteria exercised through manual testing |      5 |
| Acceptance criteria mapping coverage                 |   100% |
| Acceptance criteria manual execution coverage        |   100% |

Detailed traceability information and coverage calculations
are available in the
[Requirements Traceability Matrix](requirements-traceability-matrix.md).

The results apply only to the five authentication scenarios
tested in the recorded environment.

## 6. Defect Summary

| Measure            | Result |
| ------------------ | -----: |
| Defects Identified |      0 |
| Defects Reported   |      0 |

No defects were identified during the five documented
manual test executions.

## 7. Test Evidence

Screenshots are stored in the `manual-testing/evidence`
directory and referenced in the corresponding
test execution records.

For TC-005, the screenshot shows the final masked password
field. Manual observation was used to verify masking
throughout password entry.
