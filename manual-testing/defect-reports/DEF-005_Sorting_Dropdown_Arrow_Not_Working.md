# DEF-005 — Sorting dropdown arrow does not open the menu

## 1. Defect Details

| Attribute         | Value                 |
| ----------------- | --------------------- |
| Defect ID         | DEF-005               |
| Jira Reference    | SWAG-3                |
| Application       | SauceDemo             |
| Functional Area   | Products              |
| Severity          | Low                   |
| Priority          | Low                   |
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

Clicking the sorting dropdown arrow does not open
the sorting menu. Clicking the filter icon opens
the menu.

## 4. Preconditions

- The application is accessible.

## 5. Steps to Reproduce

1. Open the SauceDemo application.
2. Log in using the problem_user account.
3. Click the sorting dropdown arrow on the Products page.
4. Observe whether the sorting menu opens.

## 6. Expected Result

The sorting menu opens and displays the available
sorting options.

## 7. Actual Result

The sorting menu does not open.

## 8. Severity Rationale

The user can open the sorting menu by clicking
the filter icon instead of the dropdown arrow.

## 9. Evidence

- [Dropdown remains closed](../evidence/DEF-005_01_Dropdown_Closed.png)
- [Menu opened using filter icon](../evidence/DEF-005_02_Dropdown_Open.png)

## 10. Related Exploratory Testing Session

[ET-001](../exploratory-testing/ET-001_Products_and_Shopping_Cart.md)
