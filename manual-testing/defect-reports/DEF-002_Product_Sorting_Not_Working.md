# DEF-002 — Product sorting does not work

## 1. Defect Details

| Attribute         | Value                 |
| ----------------- | --------------------- |
| Defect ID         | DEF-002               |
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

Selecting Price (low to high) does not update the
sorting option or change the product order.

## 4. Preconditions

- The application is accessible.

## 5. Steps to Reproduce

1. Open the SauceDemo application.
2. Log in using the problem_user account.
3. Click the filter icon on the Products page.
4. Select Price (low to high).
5. Observe the sorting option and product order.

## 6. Expected Result

- Price (low to high) is displayed as the selected option.
- Products are displayed in ascending price order.

## 7. Actual Result

- The sorting option remains Name (A to Z).
- The product order remains unchanged.

## 8. Severity Rationale

Users cannot sort products by price but can still
browse and select products.

## 9. Evidence

- [Sorting option](../evidence/DEF-002_01_Sorting_Option.png)
- [Actual result](../evidence/DEF-002_02_Actual_Result.png)

## 10. Related Exploratory Testing Session

[ET-001](../exploratory-testing/ET-001_Products_and_Shopping_Cart.md)
