import { type Locator, type Page } from '@playwright/test';

export class ProductDetailsPage {
  readonly productName: Locator;
  readonly description: Locator;
  readonly price: Locator;
  readonly productImage: Locator;
  readonly addToCartButton: Locator;
  private readonly backToProductsButton: Locator;

  constructor(private readonly page: Page) {
    this.productName = page.getByText('Sauce Labs Backpack', { exact: true });
    this.description = page.getByText(/carry\.allTheThings\(\).*sleek, streamlined Sly Pack/);
    this.price = page.getByText('$29.99', { exact: true });
    this.productImage = page.getByRole('img', { name: 'Sauce Labs Backpack' });
    this.addToCartButton = page.locator('.inventory_details').getByRole('button', { name: 'Add to cart' });
    this.backToProductsButton = page.getByRole('button', { name: 'Back to products' });
  }

  async backToProducts(): Promise<void> {
    await this.backToProductsButton.click();
  }
}
