import { Page, Locator } from '@playwright/test';

export class CartPage {

    readonly page: Page;
    readonly cartTitle: Locator;
    readonly productQuantity: Locator;
    readonly checkoutButton: Locator;

    constructor(page: Page) {

        this.page = page;

        this.cartTitle = page.getByText('Your Cart', { exact: true });

        this.productQuantity = page.locator(
            '[data-test="item-quantity"]'
        );

        this.checkoutButton = page.getByRole('button', {
            name: 'Checkout',
            exact: true
        });

    }

    getProductName(productName: string): Locator {

        return this.page.getByText(productName, { exact: true });

    }

    async proceedToCheckout(): Promise<void> {

        await this.checkoutButton.click();

    }

}