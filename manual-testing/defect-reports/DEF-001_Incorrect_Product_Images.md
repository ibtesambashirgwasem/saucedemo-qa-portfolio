# DEF-001 — Incorrect product images

## 1. Defect Details

| Attribute         | Value                 |
| ----------------- | --------------------- |
| Defect ID         | DEF-001               |
| Jira Work Item    | SWAG-1                |
| Application       | SauceDemo             |
| Functional Area   | Products              |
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

All products on the Products page display the same
dog image instead of their corresponding product images.

## 4. Preconditions

- The application is accessible.

## 5. Steps to Reproduce

1. Open the SauceDemo application.
2. Log in using the problem_user account.
3. Observe the product images on the Products page.

## 6. Expected Result

Each product displays its corresponding product image.

## 7. Actual Result

All products display the same dog image.

## 8. Severity Rationale

Incorrect images make it difficult for users to visually
identify products, but do not prevent them from adding
products to the shopping cart.

## 9. Evidence

[DEF-001 Screenshot](../evidence/DEF-001_Incorrect_Product_Images.png)

## 10. Related Exploratory Testing Session

[ET-001](../exploratory-testing/ET-001_Products_and_Shopping_Cart.md)
