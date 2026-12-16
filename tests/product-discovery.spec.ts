import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { ProductDetailsPage } from '../pages/ProductDetailsPage';

test.describe('Product Discovery', () => {
  test('Browse, sort, and inspect a product', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // 1. Sign in with the standard user and verify the catalog.
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    const inventoryPage = new InventoryPage(page);
    await expect(inventoryPage.productCards).toHaveCount(6);

    // 2. Verify price sorting, then name sorting.
    await inventoryPage.sortProducts('Price (low to high)');
    await expect(inventoryPage.sortControl).toHaveValue('lohi');
    expect(await inventoryPage.getProductNames()).toEqual([
      'Sauce Labs Onesie',
      'Sauce Labs Bike Light',
      'Sauce Labs Bolt T-Shirt',
      'Test.allTheThings() T-Shirt (Red)',
      'Sauce Labs Backpack',
      'Sauce Labs Fleece Jacket',
    ]);

    await inventoryPage.sortProducts('Name (Z to A)');
    await expect(inventoryPage.sortControl).toHaveValue('za');
    expect(await inventoryPage.getProductNames()).toEqual([
      'Test.allTheThings() T-Shirt (Red)',
      'Sauce Labs Onesie',
      'Sauce Labs Fleece Jacket',
      'Sauce Labs Bolt T-Shirt',
      'Sauce Labs Bike Light',
      'Sauce Labs Backpack',
    ]);

    // 3. Inspect the backpack details.
    await inventoryPage.openProduct('Sauce Labs Backpack');
    const productDetails = new ProductDetailsPage(page);
    await expect(productDetails.productName).toHaveText('Sauce Labs Backpack');
    await expect(productDetails.description).toContainText('sleek, streamlined Sly Pack');
    await expect(productDetails.price).toHaveText('$29.99');
    await expect(productDetails.productImage).toBeVisible();
    await expect(productDetails.addToCartButton).toBeVisible();

    // 4. Return to the product listing and verify the cart is still empty.
    await productDetails.backToProducts();
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(inventoryPage.cartButton).toHaveAccessibleName('Cart, empty');
  });
});
