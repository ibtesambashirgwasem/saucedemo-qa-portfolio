# TC-003 — Login with an empty username

## Test Case Identification

| Attribute            | Value                                   |
| -------------------- | --------------------------------------- |
| Test Case ID         | TC-003                                  |
| Test Case Version    | 1.0                                     |
| User Story           | [SWAG-101](../requirements/SWAG-101.md) |
| Acceptance Criterion | AC-03                                   |
| Priority             | High                                    |

## Test Objective

Verify that the system prevents the user from logging
in with an empty username.

## Priority Rationale

The username is required to identify the user's account.
Failure to enforce this requirement could compromise
authentication controls and potentially allow
unauthorized access.

## Preconditions

- The system is accessible.
- The user is not authenticated.
- The Login page is displayed.

## Test Data

| Input    | Value        |
| -------- | ------------ |
| Username | Empty        |
| Password | secret_sauce |

## Test Steps

1. Ensure that the Username field is empty.
2. Enter the specified password into the Password field.
3. Click the Login button.

## Expected Result

- The system rejects the login attempt.
- The system displays an error message indicating
  that the username is required.
- The Login page remains displayed.

## Postconditions

- The user remains unauthenticated.
- The Login page remains displayed.

## Cleanup

1. Refresh the Login page.
2. Verify that both input fields are empty and the
   error message is no longer displayed.
