# TC-002 — Login with an invalid password

## Test Case Identification

| Attribute            | Value                                   |
| -------------------- | --------------------------------------- |
| Test Case ID         | TC-002                                  |
| Test Case Version    | 1.0                                     |
| User Story           | [SWAG-101](../requirements/SWAG-101.md) |
| Acceptance Criterion | AC-02                                   |
| Priority             | High                                    |

## Test Objective

Verify that the system prevents the user from logging
in with a valid username and an invalid password.

## Priority Rationale

Rejecting invalid credentials is an essential
authentication control. Failure could allow
unauthorized access to restricted application
functionality, resulting in security and business risks.

## Preconditions

- The system is accessible.
- The user is not authenticated.
- The Login page is displayed.

## Test Data

| Input    | Value            |
| -------- | ---------------- |
| Username | standard_user    |
| Password | invalid_password |

## Test Steps

1. Enter the specified username into the Username field.
2. Enter the specified password into the Password field.
3. Click the Login button.

## Expected Result

- The system rejects the login attempt.
- The system displays an appropriate error message
  indicating invalid credentials.
- The Login page remains displayed.

## Postconditions

- The user remains unauthenticated.
- The Login page remains displayed.

## Cleanup

Clear the entered credentials and dismiss the
error message to restore the initial Login page state.
