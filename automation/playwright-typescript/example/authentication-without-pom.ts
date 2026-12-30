
import {test, expect} from '@playwright/test';

test('TC-001 - Login with valid credentials', async ({page}) =>{

    await page.goto('https://www.saucedemo.com/');
    
    // Define locators
    const usernameField = page.getByPlaceholder('Username');
    const passwordField = page.getByPlaceholder('Password');
    const loginButton = page.getByRole('button',{name:'Login', exact:true});
    const productTitle = page.getByText('Products',{exact:true});

    // Verify preconditions 
    await expect(usernameField).toBeVisible();
    await expect(passwordField).toBeVisible();
    await expect(loginButton).toBeVisible();

    // Perform actions
    await usernameField.fill('standard_user');
    await passwordField.fill('secret_sauce');
    await loginButton.click();

    // Verify expected results
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    await expect(productTitle).toBeVisible();

}); 
