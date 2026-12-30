import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('TC-001 - Login with valid credentials @smoke', async ({ page }) => {

    // Create page object
    const loginPage = new LoginPage(page);

    // Navigate to the Login page
    await loginPage.goto();

    // Verify preconditions
    await expect(loginPage.usernameField).toBeVisible();
    await expect(loginPage.passwordField).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();

    // Perform actions
    await loginPage.login('standard_user', 'secret_sauce');

    // Verify expected results
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    await expect(page.getByText('Products', { exact: true })).toBeVisible();

});

test('TC-002 - Login with an invalid password', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.goto();

    // Verify preconditions
    await expect(loginPage.usernameField).toBeVisible();
    await expect(loginPage.passwordField).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();

    // Perform actions
    await loginPage.login('standard_user', 'invalid_password');

    // Verify expected results
    const errorMessage = loginPage.getErrorMessage(
        'Epic sadface: Username and password do not match any user in this service'
    );

    await expect(errorMessage).toBeVisible();
    await expect(page).toHaveURL('https://www.saucedemo.com/');

});

test('TC-003 - Login with an empty username', async ({ page }) => {

    // Create page object
    const loginPage= new LoginPage(page);

    // Navigate to the Login page
    await loginPage.goto();

    // Verify preconditions
    await expect(loginPage.usernameField).toBeVisible();
    await expect(loginPage.passwordField).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();

    // Perform actions
    await loginPage.login('','secret_sauce');

    // Verify expected results
    const errorMessage = loginPage.getErrorMessage('Epic sadface: Username is required');
    
    await expect(errorMessage).toBeVisible();
    await expect(page).toHaveURL('https://www.saucedemo.com/');

});


test('TC-004 - Login with an empty password', async ({ page }) => {

    // Create page object
    const loginPage = new LoginPage(page);

    // Navigate to the Login page
    await loginPage.goto();

    // Verify preconditions
    await expect(loginPage.usernameField).toBeVisible();
    await expect(loginPage.passwordField).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();

    // Perform actions
    await loginPage.login('standard_user','');

    // Verify expected results
   
    const errorMessage = loginPage.getErrorMessage('Epic sadface: Password is required');

    await expect(errorMessage).toBeVisible();
    await expect(page).toHaveURL('https://www.saucedemo.com/');

});