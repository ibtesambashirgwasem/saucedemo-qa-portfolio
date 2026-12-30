# TC-004 — Login with an empty password

## Test Case Identification

| Attribute            | Value                                   |
| -------------------- | --------------------------------------- |
| Test Case ID         | TC-004                                  |
| Test Case Version    | 1.0                                     |
| User Story           | [SWAG-101](../requirements/SWAG-101.md) |
| Acceptance Criterion | AC-04                                   |
| Priority             | High                                    |

## Test Objective

Verify that the system prevents the user from logging
in with an empty password.

## Priority Rationale

The password is required to verify the user's claimed
identity. Failure to enforce this requirement could
compromise authentication controls and potentially
allow unauthorized access.

## Preconditions

- The system is accessible.
- The user is not authenticated.
- The Login page is displayed.

## Test Data

| Input    | Value         |
| -------- | ------------- |
| Username | standard_user |
| Password | Empty         |

## Test Steps

1. Enter the specified username into the Username field.
2. Ensure that the Password field is empty.
3. Click the Login button.

## Expected Result

- The system rejects the login attempt.
- The system displays an error message indicating
  that the password is required.
- The Login page remains displayed.

## Postconditions

- The user remains unauthenticated.
- The Login page remains displayed.

## Cleanup

1. Refresh the Login page.
2. Verify that both input fields are empty and the
   error message is no longer displayed.
