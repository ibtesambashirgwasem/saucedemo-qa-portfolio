# DEF-004 — Last Name input overwrites First Name and prevents checkout

## 1. Defect Details

| Attribute         | Value                 |
| ----------------- | --------------------- |
| Defect ID         | DEF-004               |
| Jira Reference    | SWAG-2                |
| Application       | SauceDemo             |
| Functional Area   | Checkout              |
| Severity          | High                  |
| Priority          | High                  |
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

Entering a value in the Last Name field overwrites
the value in the First Name field.

The Last Name field remains empty, preventing the
user from proceeding with checkout.

## 4. Preconditions

- The application is accessible.

## 5. Test Data

| Input           | Value               |
| --------------- | ------------------- |
| Product         | Sauce Labs Backpack |
| First Name      | John                |
| Last Name       | Smith               |
| Zip/Postal Code | 12345               |

## 6. Steps to Reproduce

1. Open the SauceDemo application.
2. Log in using the problem_user account.
3. Add the specified product to the shopping cart.
4. Open the shopping cart.
5. Click Checkout.
6. Enter John in the First Name field.
7. Paste Smith into the Last Name field.
8. Observe both name fields.
9. Restore John in the First Name field.
10. Type Smith character by character in the Last Name field.
11. Observe both name fields after each character is entered.
12. Enter 12345 in the Zip/Postal Code field.
13. Click Continue.

## 7. Expected Result

- The First Name field retains John.
- The Last Name field displays Smith.
- The Zip/Postal Code field displays 12345.
- The user proceeds to the checkout overview page.

## 8. Actual Result

When pasting the last name:

- Smith replaces John in the First Name field.
- The Last Name field remains empty.

When typing the last name:

- Each character entered replaces the existing value
  in the First Name field.
- The Last Name field remains empty.

When clicking Continue:

- The system displays "Error: Last Name is required".
- The user cannot proceed to the checkout overview page.

## 9. Severity Rationale

The defect prevents the affected user from entering
the required checkout information and completing
a purchase.

## 10. Evidence

- [Initial first name](../evidence/DEF-004_01_Initial_First_Name.png)
- [Result after pasting last name](../evidence/DEF-004_02_Pasted_Last_Name.png)
- [Result after typing m](../evidence/DEF-004_03_Typed_Character_m.png)
- [Result after typing i](../evidence/DEF-004_04_Typed_Character_i.png)
- [Checkout error](../evidence/DEF-004_05_Checkout_Error.png)

## 11. Related Exploratory Testing Session

[ET-001](../exploratory-testing/ET-001_Products_and_Shopping_Cart.md)
