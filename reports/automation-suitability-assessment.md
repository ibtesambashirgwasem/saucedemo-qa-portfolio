# Automation Suitability Assessment

## 1. Purpose

This assessment identifies which authentication test cases
are suitable for automation based on technical feasibility,
expected benefits and the effort required.

## 2. Scope

| Attribute        | Value                                                  |
| ---------------- | ------------------------------------------------------ |
| Application      | SauceDemo                                              |
| Functional Area  | User Authentication                                    |
| User Story       | [SWAG-101](../manual-testing/requirements/SWAG-101.md) |
| Test Cases       | TC-001 to TC-005                                       |
| Automation Tool  | Playwright                                             |
| Document Version | 1.1                                                    |

## 3. Assessment Criteria

The following criteria were selected based on test automation
considerations discussed in the ISTQB syllabi [1] and [2].

| Criterion                    | Assessment Question                                                |
| ---------------------------- | ------------------------------------------------------------------ |
| Technical Feasibility        | Can the test actions and expected results be automated?            |
| Business Importance          | How important is the functionality to users and the business?      |
| Potential Risk Impact        | What could go wrong and how serious could the consequences be?     |
| Execution Frequency          | How often is the test expected to be executed?                     |
| Repeatability                | Can the test be executed consistently under equivalent conditions? |
| Implementation Effort        | How much effort is required to automate the test?                  |
| Maintenance Effort           | How much effort is required to maintain the automated test?        |
| Need for Human Judgement     | Does the test require human observation or judgement?              |
| Expected Automation Benefits | What benefits are expected from automating the test?               |

## 4. Assessment Approach

Each test case is assessed using High, Medium and Low
ratings where appropriate.

Partial indicates that the proposed automation approach
can verify only part of the test objective.

Not assessed indicates that a criterion was not evaluated.

The ratings are estimates based on the test case
specifications and observed application behaviour.

Business importance and potential risk impact are estimated
in the context of an online shopping application.

- Business importance considers why the functionality
  is important to users and the business.
- Potential risk impact considers the consequences
  of functionality failure.

The automation decision is based on the overall assessment
rather than a numerical score.

### 4.1 Automation Decisions

| Decision | Description                                           |
| -------- | ----------------------------------------------------- |
| Automate | The test case is suitable for automation.             |
| Manual   | Manual testing is more appropriate for the test case. |

### 4.2 Automation Priority

| Priority | Description                                       |
| -------- | ------------------------------------------------- |
| High     | Automation has high expected value or urgency.    |
| Medium   | Automation is useful but less urgent.             |
| Low      | Automation has limited expected value or urgency. |
| N/A      | The test case is retained for manual testing.     |

### 4.3 Test Case Priority and Automation Priority

Test case priority and automation priority are assessed
separately.

| Concept                | Question Answered                         |
| ---------------------- | ----------------------------------------- |
| Test Case Priority     | How important is it to execute this test? |
| Automation Suitability | Is this test suitable for automation?     |
| Automation Priority    | How soon should this test be automated?   |

A high-priority test case does not necessarily have
high automation suitability or high automation priority.

## 5. Test Case Assessment

### 5.1 Assessment Matrix

| Criterion                         | TC-001 | TC-002 | TC-003 | TC-004 | TC-005       |
| --------------------------------- | ------ | ------ | ------ | ------ | ------------ |
| Technical Feasibility             | High   | High   | High   | High   | Partial      |
| Business Importance               | High   | High   | High   | High   | High         |
| Potential Risk Impact             | High   | High   | High   | High   | High         |
| Execution Frequency (Anticipated) | High   | High   | High   | High   | High         |
| Repeatability                     | High   | High   | High   | High   | High         |
| Implementation Effort (Estimated) | Low    | Low    | Low    | Low    | Not assessed |
| Maintenance Effort (Estimated)    | Low    | Low    | Low    | Low    | Not assessed |
| Need for Human Judgement          | Low    | Low    | Low    | Low    | High         |
| Expected Automation Benefits      | High   | High   | High   | High   | Low          |

### 5.2 Automation Decisions and Rationales

#### TC-001 — Login with valid credentials

**Test Case:** [TC-001](../manual-testing/test-cases/TC-001_Valid_Login.md)

**Automation Decision:** Automate

**Automation Priority:** High

**Rationale:**

Successful login is important for accessing the application.
The test is easy to automate and useful for regular
smoke and regression testing.

#### TC-002 — Login with an invalid password

**Test Case:** [TC-002](../manual-testing/test-cases/TC-002_Invalid_Password.md)

**Automation Decision:** Automate

**Automation Priority:** High

**Rationale:**

Rejecting invalid credentials is an important authentication
control. The test is repeatable, easy to automate and
useful for regression testing.

#### TC-003 — Login with an empty username

**Test Case:** [TC-003](../manual-testing/test-cases/TC-003_Empty_Username.md)

**Automation Decision:** Automate

**Automation Priority:** High

**Rationale:**

The test verifies that the username requirement is enforced.
It is repeatable, easy to automate and is expected to
require little maintenance.

#### TC-004 — Login with an empty password

**Test Case:** [TC-004](../manual-testing/test-cases/TC-004_Empty_Password.md)

**Automation Decision:** Automate

**Automation Priority:** High

**Rationale:**

The test verifies that the password requirement is enforced.
It is repeatable, easy to automate and is expected to
require little maintenance.

#### TC-005 — Password masking during entry

**Test Case:** [TC-005](../manual-testing/test-cases/TC-005_Password_Masking.md)

**Automation Decision:** Manual

**Automation Priority:** N/A

**Rationale:**

Manual testing was selected to visually observe password
masking as each character is entered.

The test is quick and easy to execute manually, so
automation is not prioritized.

## 6. Automation Selection Summary

| Test Case | Test Case Priority | Automation Decision | Automation Priority |
| --------- | ------------------ | ------------------- | ------------------- |
| TC-001    | High               | Automate            | High                |
| TC-002    | High               | Automate            | High                |
| TC-003    | High               | Automate            | High                |
| TC-004    | High               | Automate            | High                |
| TC-005    | High               | Manual              | N/A                 |

| Measure                          | Number of Test Cases | Percentage |
| -------------------------------- | -------------------: | ---------: |
| Total Test Cases Assessed        |                    5 |       100% |
| Selected for Automation          |                    4 |        80% |
| Selected for Manual Testing Only |                    1 |        20% |

These percentages represent automation selection decisions,
not test execution results.

## 7. References

[1] International Software Testing Qualifications Board
(ISTQB). (2024). Certified Tester Foundation Level
Syllabus, Version 4.0.1.

[2] International Software Testing Qualifications Board
(ISTQB). (2024). Certified Tester Advanced Level Test
Automation Engineering Syllabus, Version 2.0.

https://www.istqb.org/

The assessment criteria and rating scale were defined
for this portfolio project and are not a prescribed
ISTQB assessment template.
