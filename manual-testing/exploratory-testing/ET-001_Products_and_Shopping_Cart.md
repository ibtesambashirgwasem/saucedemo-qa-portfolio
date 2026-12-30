# ET-001 — Exploratory Testing Session

## 1. Session Details

| Attribute        | Value                       |
| ---------------- | --------------------------- |
| Session ID       | ET-001                      |
| Application      | SauceDemo                   |
| Functional Areas | Products, Cart and Checkout |
| User Account     | problem_user                |
| Testing Method   | Exploratory Testing         |
| Tested By        | Ibtesam Bashir Gwasem       |
| Session Date     | December 26, 2026           |

## 2. Test Charter

Explore product browsing, shopping cart and checkout
functionality to identify defects.

## 3. Areas Explored

- Product images.
- Product sorting.
- Adding products to the shopping cart.
- Removing products from the Products page.
- Removing products from the shopping cart page.
- Entering checkout information.
- Proceeding to the order overview.

## 4. Observations

| Area                           | Observation                                                                                                                                                      |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Product images                 | All products display the same dog image.                                                                                                                         |
| Product sorting                | Selecting Price (low to high) does not change the sorting option or product order.                                                                               |
| Sorting dropdown               | Clicking the dropdown arrow does not open the menu, but clicking the filter icon opens it.                                                                       |
| Add to cart                    | Products can be added to the shopping cart.                                                                                                                      |
| Remove from Products page      | Clicking Remove does not remove the product from the shopping cart.                                                                                              |
| Remove from shopping cart page | Products can be removed successfully.                                                                                                                            |
| Checkout information           | Pasting a last name replaces the first name. When typing, each character replaces the existing value in the First Name field. The Last Name field remains empty. |
| Checkout continuation          | The system displays "Error: Last Name is required". The user cannot proceed to the order overview.                                                               |

## 5. Expected Behaviour

Official requirements were not available. Expected
behaviour was determined using interface labels,
common user expectations and knowledge of online
shopping applications.

## 6. Defects Identified

| Defect ID                                                                  | Description                                                              |
| -------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| [DEF-001](../defect-reports/DEF-001_Incorrect_Product_Images.md)           | All products display the same incorrect image.                           |
| [DEF-002](../defect-reports/DEF-002_Product_Sorting_Not_Working.md)        | Product sorting does not work.                                           |
| [DEF-003](../defect-reports/DEF-003_Remove_Button_Not_Working.md)          | Products cannot be removed using the Remove button on the Products page. |
| [DEF-004](../defect-reports/DEF-004_Last_Name_Input_Prevents_Checkout.md)  | Entering a last name replaces the first name and prevents checkout.      |
| [DEF-005](../defect-reports/DEF-005_Sorting_Dropdown_Arrow_Not_Working.md) | Clicking the sorting dropdown arrow does not open the menu.              |

## 7. Session Summary

Five defects were identified during exploratory testing.

Checkout could not be completed because the Last Name
field did not retain input.
