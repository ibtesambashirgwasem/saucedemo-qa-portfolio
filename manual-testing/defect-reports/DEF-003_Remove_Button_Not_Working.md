# DEF-003 — Remove button does not work on the Products page

## 1. Defect Details

| Attribute         | Value                 |
| ----------------- | --------------------- |
| Defect ID         | DEF-003               |
| Application       | SauceDemo             |
| Functional Area   | Products and Cart     |
| Severity          | Medium                |
| Priority          | Medium                |
| Status            | Open                  |
| Reported By       | Ibtesam Bashir Gwasem |
| Date Reported     | December 26, 2026     |
| Identified During | Exploratory Testing   |

## 2. Test Environment

| Attribute        | Value                      |
| ---------------- | -------------------------- |
| Application URL  | https://www.saucedemo.com/ |
| Operating System | Windows 11 Home            |
| Browser          | Google Chrome              |
| User Account     | problem_user               |

## 3. Description

Clicking the Remove button on the Products page does
not remove the selected product from the shopping cart.

## 4. Preconditions

- The application is accessible.
- The shopping cart is empty.

## 5. Steps to Reproduce

1. Open the SauceDemo application.
2. Log in using the problem_user account.
3. Add the Sauce Labs Backpack to the shopping cart.
4. Verify that the shopping cart badge displays 1.
5. Click the Remove button for the product.
6. Observe the button and shopping cart badge.
7. Open the shopping cart.

## 6. Expected Result

- The Remove button changes to Add to cart.
- The shopping cart badge disappears.
- The shopping cart is empty.

## 7. Actual Result

- The button remains Remove.
- The shopping cart badge continues to display 1.
- The Sauce Labs Backpack remains in the shopping cart
  with a quantity of 1.

## 8. Severity Rationale

Users cannot remove the product from the Products
page but can remove it directly from the shopping
cart page.

## 9. Evidence

- [Products page](../evidence/DEF-003_01_Products_Page.png)
- [Shopping cart page](../evidence/DEF-003_02_Shopping_Cart.png)

## 10. Related Exploratory Testing Session

[ET-001](../exploratory-testing/ET-001_Products_and_Shopping_Cart.md)
