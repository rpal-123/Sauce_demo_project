import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';

test.describe('Cart Management', () => {
  test('Add items to the cart and remove an item', async ({ page }) => {
    // 1. Sign in with a clean cart.
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    const inventoryPage = new InventoryPage(page);
    await expect(inventoryPage.cartButton).toHaveAccessibleName('Cart, empty');

    // 2. Add the backpack and bike light.
    await inventoryPage.addProduct('Sauce Labs Backpack');
    await inventoryPage.addProduct('Sauce Labs Bike Light');
    await expect(inventoryPage.removeProductButton('Sauce Labs Backpack')).toBeVisible();
    await expect(inventoryPage.removeProductButton('Sauce Labs Bike Light')).toBeVisible();
    await expect(inventoryPage.cartButton).toHaveAccessibleName('Cart, 2 items');

    // 3. Verify both cart rows and their item details.
    await inventoryPage.openCart();
    const cartPage = new CartPage(page);
    await expect(cartPage.itemRows).toHaveCount(2);
    await expect(cartPage.itemRow('Sauce Labs Backpack')).toContainText('$29.99');
    await expect(cartPage.itemRow('Sauce Labs Bike Light')).toContainText('$9.99');
    await expect(cartPage.itemRow('Sauce Labs Backpack').getByText('1', { exact: true })).toBeVisible();
    await expect(cartPage.itemRow('Sauce Labs Bike Light').getByText('1', { exact: true })).toBeVisible();
    await expect(cartPage.continueShoppingButton).toBeVisible();
    await expect(cartPage.checkoutButton).toBeVisible();

    // 4. Remove the bike light and confirm the backpack remains.
    await cartPage.removeItem('Sauce Labs Bike Light');
    await expect(cartPage.itemRows).toHaveCount(1);
    await expect(cartPage.itemRow('Sauce Labs Backpack')).toBeVisible();
    await expect(cartPage.itemRow('Sauce Labs Bike Light')).toHaveCount(0);
    await expect(cartPage.cartButton).toHaveAccessibleName('Cart, 1 items');

    // 5. Continue shopping and verify the backpack is still in the cart.
    await cartPage.continueShopping();
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(inventoryPage.removeProductButton('Sauce Labs Backpack')).toBeVisible();
    await expect(inventoryPage.cartButton).toHaveAccessibleName('Cart, 1 items');
  });
});
