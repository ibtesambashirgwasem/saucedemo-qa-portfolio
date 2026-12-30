import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test('TC-006 - View available products @smoke', async ({ page }) => {

    // Create page objects
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);

    // Establish preconditions
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');

    // Verify expected results
    await expect(productsPage.productsTitle).toBeVisible();

    const productName = productsPage.getProductName('Sauce Labs Backpack');
    await expect(productName).toBeVisible();

});
test('TC-007 - Add a product to the cart @smoke', async ({ page }) => {

    // Create page objects
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);

    // Establish preconditions
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');

    await expect(productsPage.productsTitle).toBeVisible();

    const productName = productsPage.getProductName('Sauce Labs Backpack');

    await expect(productName).toBeVisible();
    await expect(productsPage.cartBadge).toHaveCount(0);

    // Perform action
    await productsPage.addBackpackToCart();

    // Verify expected results
    await expect(productsPage.removeBackpackButton).toBeVisible();
    await expect(productsPage.cartBadge).toHaveText('1');

});

test('TC-008 - Verify the selected product in the shopping cart @smoke', async ({ page }) => {

    // Create page objects
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    // Establish preconditions
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');

    await expect(productsPage.productsTitle).toBeVisible();
    await expect(productsPage.cartBadge).toHaveCount(0);

    await productsPage.addBackpackToCart();

    // Perform action
    await productsPage.openCart();

    // Verify expected results
    await expect(cartPage.cartTitle).toBeVisible();

    const productName = cartPage.getProductName('Sauce Labs Backpack');

    await expect(productName).toBeVisible();
    await expect(cartPage.productQuantity).toHaveText('1');

});
test('TC-009 - Access checkout @smoke', async ({ page }) => {

    // Create page objects
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    // Establish preconditions
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');

    await expect(productsPage.productsTitle).toBeVisible();
    await expect(productsPage.cartBadge).toHaveCount(0);

    await productsPage.addBackpackToCart();
    await productsPage.openCart();

    await expect(cartPage.cartTitle).toBeVisible();

    const productName = cartPage.getProductName('Sauce Labs Backpack');

    await expect(productName).toBeVisible();
    await expect(cartPage.productQuantity).toHaveText('1');

    // Perform action
    await cartPage.proceedToCheckout();

    // Verify expected result
    await expect(checkoutPage.checkoutTitle).toBeVisible();

});