import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutInformationPage } from '../pages/CheckoutInformationPage';
import { CheckoutOverviewPage } from '../pages/CheckoutOverviewPage';
import { CheckoutCompletePage } from '../pages/CheckoutCompletePage';

test.describe('Order Completion', () => {
  test('Complete a purchase and verify the confirmation', async ({ page }) => {
    // 1. Sign in and add the backpack.
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addProduct('Sauce Labs Backpack');
    await expect(inventoryPage.cartButton).toHaveAccessibleName('Cart, 1 items');

    // 2. Checkout and verify the order overview.
    await inventoryPage.openCart();
    const cartPage = new CartPage(page);
    await cartPage.checkout();
    const checkoutInformation = new CheckoutInformationPage(page);
    await checkoutInformation.fillCustomerInformation('Taylor', 'Morgan', '94107');
    await checkoutInformation.continue();
    const checkoutOverview = new CheckoutOverviewPage(page);
    await expect(checkoutOverview.itemRow('Sauce Labs Backpack')).toContainText('$29.99');
    await expect(checkoutOverview.itemTotal).toHaveText('Item total: $29.99');
    await expect(checkoutOverview.tax).toHaveText('Tax: $2.40');
    await expect(checkoutOverview.total).toHaveText('Total: $32.39');

    // 3. Finish the order and verify confirmation and the cleared cart.
    await checkoutOverview.finish();
    const completePage = new CheckoutCompletePage(page);
    await expect(page).toHaveURL(/\/checkout-complete\.html$/);
    await expect(completePage.confirmationHeading).toHaveText('Thank you for your order!');
    await expect(completePage.dispatchMessage).toContainText('Your order has been dispatched');
    await expect(completePage.cartButton).toHaveAccessibleName('Cart, empty');
    await expect(completePage.backHomeButton).toBeVisible();
    await expect(completePage.generatePdfButton).toBeVisible();

    // 4. Return to the product listing with an empty cart.
    await completePage.backHome();
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(inventoryPage.pageHeading).toHaveText('Products');
    await expect(inventoryPage.cartButton).toHaveAccessibleName('Cart, empty');
  });
});
