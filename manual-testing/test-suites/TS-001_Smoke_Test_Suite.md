# TS-001 — Smoke Test Suite

## 1. Test Suite Identification

| Attribute            | Value                                       |
| -------------------- | ------------------------------------------- |
| Test Suite ID        | TS-001                                      |
| Application          | SauceDemo                                   |
| Functional Areas     | Authentication, Products, Cart and Checkout |
| Testing Method       | Automated                                   |
| Automation Framework | Playwright                                  |

## 2. Test Suite Objective

Verify that critical application functionality works
before proceeding with further testing.

## 3. Preconditions

- The system is accessible.
- The standard_user account is available.
- The Sauce Labs Backpack product is available.
- The automation environment is configured.

## 4. Test Cases

| Test Case ID                                           | Description                                      | Priority |
| ------------------------------------------------------ | ------------------------------------------------ | -------- |
| [TC-001](../test-cases/TC-001_Valid_Login.md)          | Login with valid credentials                     | High     |
| [TC-006](../test-cases/TC-006_View_Products.md)        | View available products                          | High     |
| [TC-007](../test-cases/TC-007_Add_Product_To_Cart.md)  | Add a product to the cart                        | High     |
| [TC-008](../test-cases/TC-008_Verify_Shopping_Cart.md) | Verify the selected product in the shopping cart | High     |
| [TC-009](../test-cases/TC-009_Access_Checkout.md)      | Access checkout                                  | High     |

## 5. Execution Approach

- Implement automated tests based on the test case specifications.
- Identify smoke tests using the @smoke tag.
- Ensure that tests do not depend on the execution of other tests.
- Review the Playwright test report.
- Investigate failed tests before proceeding with further testing.

Execute the following command from the Playwright project directory:

    npx playwright test --project=chromium --grep "@smoke"

## 6. Pass Criteria

The smoke test suite passes when all five test cases
have been executed and passed.
