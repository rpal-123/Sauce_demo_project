import { type Locator, type Page } from '@playwright/test';

export class CheckoutOverviewPage {
  readonly itemRows: Locator;
  readonly paymentInformation: Locator;
  readonly shippingInformation: Locator;
  readonly itemTotal: Locator;
  readonly tax: Locator;
  readonly total: Locator;
  private readonly finishButton: Locator;

  constructor(private readonly page: Page) {
    this.itemRows = page.locator('.cart_item');
    this.paymentInformation = page.getByText('SauceCard #31337', { exact: true });
    this.shippingInformation = page.getByText('Free Pony Express Delivery!', { exact: true });
    this.itemTotal = page.getByText('Item total: $29.99', { exact: true });
    this.tax = page.getByText('Tax: $2.40', { exact: true });
    this.total = page.getByText('Total: $32.39', { exact: true });
    this.finishButton = page.getByRole('button', { name: 'Finish' });
  }

  itemRow(productName: string): Locator {
    return this.itemRows.filter({ hasText: productName });
  }

  async finish(): Promise<void> {
    await this.finishButton.click();
  }
}
