# TS-002 — Regression Test Suite

## 1. Test Suite Identification

| Attribute           | Value                 |
| ------------------- | --------------------- |
| Test Suite ID       | TS-002                |
| Test Suite Version  | 1.0                   |
| Test Suite Name     | Regression Test Suite |
| Application         | SauceDemo             |
| Functional Area     | User Authentication   |
| Test Suite Priority | High                  |

## 2. Objective

Verify that existing authentication functionality
continues to behave as expected following application
changes.

## 3. Scope

The current regression test suite covers:

- Login with valid credentials.
- Login with invalid credentials.
- Mandatory username validation.
- Mandatory password validation.
- Password masking during entry.

## 4. Test Case Selection Rationale

Authentication is a business-critical functionality
that controls access to the application.

All five currently designed authentication test cases
are included to support the detection of unintended
changes affecting successful login, credential
validation and password confidentiality.

## 5. Test Case Membership

| Test Case ID                                       | Test Case Title                | Priority |
| -------------------------------------------------- | ------------------------------ | -------- |
| [TC-001](../test-cases/TC-001_Valid_Login.md)      | Login with valid credentials   | High     |
| [TC-002](../test-cases/TC-002_Invalid_Password.md) | Login with an invalid password | High     |
| [TC-003](../test-cases/TC-003_Empty_Username.md)   | Login with an empty username   | High     |
| [TC-004](../test-cases/TC-004_Empty_Password.md)   | Login with an empty password   | High     |
| [TC-005](../test-cases/TC-005_Password_Masking.md) | Password masking during entry  | High     |

## 6. Entry Criteria

- The application is accessible.
- The test environment is available.
- The required test data is available.
- The test case preconditions are satisfied.
- Relevant application changes have been identified,
  where change information is available.

## 7. Execution Strategy

The regression test suite is intended to be executed:

- Following relevant application changes.
- Following defect fixes that may affect authentication.
- Before release, where applicable.
- Periodically to verify existing functionality.

Test cases should be executed independently to
minimize dependencies between test executions.

## 8. Exit Criteria

- All planned test cases have been executed.
- Execution results have been documented.
- Failed and blocked test executions have been
  investigated.
- Identified defects have been documented and assessed.
- Remaining risks have been evaluated.

Any decision to conclude testing with unresolved
defects or unexecuted tests should be documented
and justified.

## 9. Execution Method

Manual and automated testing.

Automation suitability will be assessed for each
test case individually. Test cases requiring direct
human observation may use a combination of manual
and automated testing.

## 10. Limitations

The current regression test suite is limited to the
five designed authentication test cases.

It does not provide exhaustive coverage of
authentication functionality.

Application change history, internal requirements
and release information are not available.

This suite represents a proposed testing strategy
for an independent portfolio project, rather than
an official SauceDemo testing procedure.
