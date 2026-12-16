import { type Locator, type Page } from '@playwright/test';

const sortLabels = {
  'Name (A to Z)': 'az',
  'Name (Z to A)': 'za',
  'Price (low to high)': 'lohi',
  'Price (high to low)': 'hilo',
} as const;

export type ProductSortLabel = keyof typeof sortLabels;

export class InventoryPage {
  readonly pageHeading: Locator;
  readonly productCards: Locator;
  readonly sortControl: Locator;
  readonly cartButton: Locator;
  private readonly productNames: Locator;

  constructor(private readonly page: Page) {
    this.pageHeading = page.getByText('Products', { exact: true });
    this.productCards = page.locator('.inventory_item');
    this.productNames = page.locator('.inventory_item_name');
    this.sortControl = page.getByRole('combobox', { name: 'Sort products' });
    this.cartButton = page.getByRole('button', { name: /^Cart/ });
  }

  async sortProducts(label: ProductSortLabel): Promise<void> {
    await this.sortControl.selectOption(sortLabels[label]);
  }

  async getProductNames(): Promise<string[]> {
    return this.productNames.allTextContents();
  }

  async addProduct(productName: string): Promise<void> {
    await this.productCard(productName).getByRole('button', { name: 'Add to cart' }).click();
  }

  removeProductButton(productName: string): Locator {
    return this.productCard(productName).getByRole('button', { name: 'Remove' });
  }

  async openProduct(productName: string): Promise<void> {
    await this.productCard(productName)
      .getByRole('button', { name: `View details for ${productName}` })
      .first()
      .click();
  }

  async openCart(): Promise<void> {
    await this.cartButton.click();
  }

  private productCard(productName: string): Locator {
    return this.productCards.filter({ hasText: productName });
  }
}
