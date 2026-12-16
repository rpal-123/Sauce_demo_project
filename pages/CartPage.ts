import { type Locator, type Page } from '@playwright/test';

export class CartPage {
  readonly itemRows: Locator;
  readonly continueShoppingButton: Locator;
  readonly checkoutButton: Locator;
  readonly cartButton: Locator;

  constructor(private readonly page: Page) {
    this.itemRows = page.locator('.cart_item');
    this.continueShoppingButton = page.getByRole('button', { name: 'Continue Shopping' });
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
    this.cartButton = page.getByRole('button', { name: /^Cart/ });
  }

  itemRow(productName: string): Locator {
    return this.itemRows.filter({ hasText: productName });
  }

  async removeItem(productName: string): Promise<void> {
    await this.itemRow(productName).getByRole('button', { name: 'Remove' }).click();
  }

  async continueShopping(): Promise<void> {
    await this.continueShoppingButton.click();
  }

  async checkout(): Promise<void> {
    await this.checkoutButton.click();
  }
}
