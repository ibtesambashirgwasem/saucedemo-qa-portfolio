# TC-006 — View available products

## Test Case Identification

| Attribute            | Value                                   |
| -------------------- | --------------------------------------- |
| Test Case ID         | TC-006                                  |
| Test Case Version    | 1.0                                     |
| User Story           | [SWAG-102](../requirements/SWAG-102.md) |
| Acceptance Criterion | AC-01                                   |
| Priority             | High                                    |

## Test Objective

Verify that an authenticated user can view available products.

## Priority Rationale

Users need to view available products before selecting
a product for purchase.

## Preconditions

- The system is accessible.
- The user is authenticated using the standard_user account.

## Test Data

| Input   | Value               |
| ------- | ------------------- |
| Product | Sauce Labs Backpack |

## Test Steps

1. Observe the Products page.
2. Locate the specified product.

## Expected Result

- The Products page is displayed.
- The specified product is displayed.

## Postconditions

- The user remains authenticated.
- The Products page remains displayed.

## Cleanup

1. Log out of the application.
2. Verify that the Login page is displayed.
