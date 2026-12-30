# TC-001 — Login with valid credentials

## Test Case Identification

| Attribute            | Value                                   |
| -------------------- | --------------------------------------- |
| Test Case ID         | TC-001                                  |
| Test Case Version    | 1.0                                     |
| User Story           | [SWAG-101](../requirements/SWAG-101.md) |
| Acceptance Criterion | AC-01                                   |
| Priority             | High                                    |

## Test Objective

Verify that the system allows the user to log in
with valid credentials.

## Priority Rationale

Successful login is a business-critical functionality.
Failure could prevent registered users from accessing
products, adding products to the shopping cart and
completing purchases.

## Preconditions

- The system is accessible.
- The user is not authenticated.
- The Login page is displayed.

## Test Data

| Input    | Value         |
| -------- | ------------- |
| Username | standard_user |
| Password | secret_sauce  |

## Test Steps

1. Enter the specified username into the Username field.
2. Enter the specified password into the Password field.
3. Click the Login button.

## Expected Result

The system allows the user to log in with valid
credentials and redirects the user to the Products
page (`/inventory.html`).

## Postconditions

- The user is authenticated.
- The Products page is displayed.

## Cleanup

Log out of the application to restore the
unauthenticated state.
