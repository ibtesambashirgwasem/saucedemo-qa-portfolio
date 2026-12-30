# TC-007 — Add a product to the cart

## Test Case Identification

| Attribute            | Value                                   |
| -------------------- | --------------------------------------- |
| Test Case ID         | TC-007                                  |
| Test Case Version    | 1.0                                     |
| User Story           | [SWAG-102](../requirements/SWAG-102.md) |
| Acceptance Criterion | AC-02                                   |
| Priority             | High                                    |

## Test Objective

Verify that the user can add a product to the shopping cart.

## Priority Rationale

Adding products to the shopping cart is required
to proceed with a purchase.

## Preconditions

- The system is accessible.
- The user is authenticated using the standard_user account.
- The Products page is displayed.
- The shopping cart is empty.
- The specified product is available.

## Test Data

| Input   | Value               |
| ------- | ------------------- |
| Product | Sauce Labs Backpack |

## Test Steps

1. Locate the specified product on the Products page.
2. Click the Add to cart button for the product.

## Expected Result

- The specified product is added to the shopping cart.
- The Add to cart button changes to Remove for the product.
- The shopping cart badge displays 1.

## Postconditions

- The shopping cart contains one product.
- The user remains authenticated.
- The Products page remains displayed.

## Cleanup

1. Click the Remove button for the added product.
2. Verify that the shopping cart is empty.
3. Log out of the application.
4. Verify that the Login page is displayed.
