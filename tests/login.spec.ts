import { test, expect } from '@playwright/test';
import { env } from 'node:process';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

const sauceUsername = env.SAUCE_USERNAME;
const saucePassword = env.SAUCE_PASSWORD;

if (!sauceUsername || !saucePassword) {
  throw new Error('Set the SAUCE_USERNAME and SAUCE_PASSWORD environment variables to run the login test.');
}

test.describe('Authentication', () => {
  test('Sign in with valid credentials and reject a locked-out account', async ({ page, browser }) => {
    const loginPage = new LoginPage(page);

    // 1. Start from a fresh login page and submit the form blank.
    await loginPage.goto();
    await loginPage.submitLogin();
    await expect(loginPage.errorMessage).toContainText('Username is required');

    // 2. Sign in with valid credentials and verify the inventory page.
    await loginPage.login(sauceUsername, saucePassword);
    await expect(page).toHaveURL(/\/inventory\.html$/);
    const inventoryPage = new InventoryPage(page);
    await expect(inventoryPage.pageHeading).toHaveText('Products');
    await expect(inventoryPage.productCards).toHaveCount(6);
    await expect(inventoryPage.cartButton).toHaveAccessibleName('Cart, empty');

    // 3. Use an isolated browser context to verify the locked-out account.
    const lockedOutContext = await browser.newContext();
    const lockedOutPage = await lockedOutContext.newPage();
    const lockedOutLogin = new LoginPage(lockedOutPage);
    await lockedOutLogin.goto();
    await lockedOutLogin.login('locked_out_user', 'secret_sauce');
    await expect(lockedOutPage).toHaveURL('https://www.saucedemo.com/');
    await expect(lockedOutLogin.errorMessage).toContainText('Sorry, this user has been locked out');
    await lockedOutContext.close();
  });
});
