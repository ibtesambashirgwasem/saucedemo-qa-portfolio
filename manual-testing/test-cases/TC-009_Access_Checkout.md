# TC-009 — Access checkout

## Test Case Identification

| Attribute            | Value                                   |
| -------------------- | --------------------------------------- |
| Test Case ID         | TC-009                                  |
| Test Case Version    | 1.0                                     |
| User Story           | [SWAG-102](../requirements/SWAG-102.md) |
| Acceptance Criterion | AC-04                                   |
| Priority             | High                                    |

## Test Objective

Verify that the user can proceed from the shopping cart
to the checkout information page.

## Priority Rationale

Users need to access checkout to complete a purchase.

## Preconditions

- The system is accessible.
- The user is authenticated using the standard_user account.
- The shopping cart contains only the specified product
  with a quantity of 1.
- The shopping cart page (Your Cart) is displayed.

## Test Data

| Input    | Value               |
| -------- | ------------------- |
| Product  | Sauce Labs Backpack |
| Quantity | 1                   |

## Test Steps

1. Click the Checkout button.
2. Observe the displayed page.

## Expected Result

- The checkout information page (Checkout: Your Information)
  is displayed.

## Postconditions

- The user remains authenticated.
- The specified product remains in the shopping cart.
- The checkout information page remains displayed.

## Cleanup

1. Click the Cancel button.
2. Verify that the shopping cart page is displayed.
3. Remove the specified product from the shopping cart.
4. Verify that the shopping cart is empty.
5. Log out of the application.
6. Verify that the Login page is displayed.
