import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutInformationPage } from '../pages/CheckoutInformationPage';
import { CheckoutOverviewPage } from '../pages/CheckoutOverviewPage';

test.describe('Checkout Information', () => {
  test('Validate required checkout fields and review the order', async ({ page }) => {
    // 1. Sign in, add the backpack, and open checkout.
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addProduct('Sauce Labs Backpack');
    await inventoryPage.openCart();
    const cartPage = new CartPage(page);
    await cartPage.checkout();

    const checkoutInformation = new CheckoutInformationPage(page);
    await expect(checkoutInformation.firstNameInput).toBeVisible();
    await expect(checkoutInformation.lastNameInput).toBeVisible();
    await expect(checkoutInformation.postalCodeInput).toBeVisible();

    // 2. Verify required-field validation.
    await checkoutInformation.continue();
    await expect(page).toHaveURL(/\/checkout-step-one\.html$/);
    await expect(checkoutInformation.errorMessage).toContainText('First Name is required');

    // 3. Enter valid information and verify the order overview.
    await checkoutInformation.fillCustomerInformation('Taylor', 'Morgan', '94107');
    await checkoutInformation.continue();
    const checkoutOverview = new CheckoutOverviewPage(page);
    await expect(page).toHaveURL(/\/checkout-step-two\.html$/);
    await expect(checkoutOverview.itemRows).toHaveCount(1);
    await expect(checkoutOverview.itemRow('Sauce Labs Backpack')).toContainText('$29.99');
    await expect(checkoutOverview.itemRow('Sauce Labs Backpack').getByText('1', { exact: true })).toBeVisible();
    await expect(checkoutOverview.paymentInformation).toContainText('SauceCard #31337');
    await expect(checkoutOverview.shippingInformation).toContainText('Free Pony Express Delivery!');
    await expect(checkoutOverview.itemTotal).toHaveText('Item total: $29.99');
    await expect(checkoutOverview.tax).toHaveText('Tax: $2.40');
    await expect(checkoutOverview.total).toHaveText('Total: $32.39');
  });
});
