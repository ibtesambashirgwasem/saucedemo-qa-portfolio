# TC-008 — Verify the selected product in the shopping cart

## Test Case Identification

| Attribute            | Value                                   |
| -------------------- | --------------------------------------- |
| Test Case ID         | TC-008                                  |
| Test Case Version    | 1.0                                     |
| User Story           | [SWAG-102](../requirements/SWAG-102.md) |
| Acceptance Criterion | AC-03                                   |
| Priority             | High                                    |

## Test Objective

Verify that the selected product is correctly displayed
in the shopping cart.

## Priority Rationale

Users need to verify their selected products before
proceeding to checkout.

## Preconditions

- The system is accessible.
- The user is authenticated using the standard_user account.
- The Products page is displayed.
- The shopping cart contains only the specified product
  with a quantity of 1.

## Test Data

| Input    | Value               |
| -------- | ------------------- |
| Product  | Sauce Labs Backpack |
| Quantity | 1                   |

## Test Steps

1. Click the shopping cart icon.
2. Verify the displayed product name and quantity.

## Expected Result

- The shopping cart page (Your Cart) is displayed.
- The specified product is displayed in the shopping cart.
- The displayed quantity is 1.

## Postconditions

- The user remains authenticated.
- The specified product remains in the shopping cart.
- The shopping cart page remains displayed.

## Cleanup

1. Click the Remove button for the specified product.
2. Verify that the shopping cart is empty.
3. Log out of the application.
4. Verify that the Login page is displayed.
