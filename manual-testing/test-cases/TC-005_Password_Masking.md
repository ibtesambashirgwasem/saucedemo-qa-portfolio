# TC-005 — Password masking during entry

## Test Case Identification

| Attribute            | Value                                   |
| -------------------- | --------------------------------------- |
| Test Case ID         | TC-005                                  |
| Test Case Version    | 1.0                                     |
| User Story           | [SWAG-101](../requirements/SWAG-101.md) |
| Acceptance Criterion | AC-05                                   |
| Priority             | High                                    |

## Test Objective

Verify that the system masks password characters
during entry.

## Priority Rationale

Password masking is important for protecting password
confidentiality. Failure to mask password characters
during entry could expose the user's password to
nearby individuals, potentially leading to unauthorized
account access.

## Preconditions

- The system is accessible.
- The user is not authenticated.
- The Login page is displayed.
- The Password field is empty.

## Test Data

| Input    | Value        |
| -------- | ------------ |
| Password | secret_sauce |

## Test Steps

1. Enter the specified password into the Password
   field one character at a time, observing the
   displayed characters as each character is entered.

## Expected Result

- Each password character is displayed as a masking
  symbol rather than its actual character during entry.

## Postconditions

- The Password field contains masked characters.
- The user remains unauthenticated.
- The Login page remains displayed.

## Cleanup

1. Refresh the Login page.
2. Verify that the Password field is empty.
