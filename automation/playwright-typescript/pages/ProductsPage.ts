import { Page, Locator } from '@playwright/test';

export class ProductsPage {

    readonly page: Page;
    readonly productsTitle: Locator;
    readonly addBackpackButton: Locator;
    readonly removeBackpackButton: Locator;
    readonly cartBadge: Locator;
    readonly cartLink: Locator;

    constructor(page: Page) {

        this.page = page;
        this.productsTitle = page.getByText('Products', { exact: true });

        this.addBackpackButton = page.locator(
            '[data-test="add-to-cart-sauce-labs-backpack"]'
        );

        this.removeBackpackButton = page.locator(
            '[data-test="remove-sauce-labs-backpack"]'
        );

        this.cartBadge = page.locator(
            '[data-test="shopping-cart-badge"]'
        );

        this.cartLink = page.locator(
            '[data-test="shopping-cart-link"]'
        );

     

    }

    getProductName(productName: string): Locator {

        return this.page.getByText(productName, { exact: true });

    }

    async addBackpackToCart(): Promise<void> {

        await this.addBackpackButton.click();

    }

    async openCart(): Promise<void> {

        await this.cartLink.click();

    }

}