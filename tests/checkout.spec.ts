import { test, expect } from '../fixtures/baseTest';
import credentials from '../test-data/credentials.json';

test.describe('Shopping cart and checkout', () => {
  test('adds a product to the cart and displays the correct cart count', async ({ inventoryPage }) => {
    await inventoryPage.addBackpackToCart();
    await expect(inventoryPage.cartBadge).toHaveText('1');
  });

  test('completes checkout for a valid customer', async ({ inventoryPage, page }) => {
    await inventoryPage.addBackpackToCart();
    await inventoryPage.openCart();
    await expect(page.getByTestId('inventory-item-name')).toHaveText('Sauce Labs Backpack');
    await inventoryPage.startCheckout();

    await inventoryPage.fillCheckoutInformation(
      credentials.checkout.firstName,
      credentials.checkout.lastName,
      credentials.checkout.postalCode
    );
    await expect(page).toHaveURL(/checkout-step-two\.html/);
    await expect(page.getByTestId('total-label')).toContainText('Total');
    await inventoryPage.finishCheckout();
    await expect(page.getByTestId('complete-header')).toHaveText('Thank you for your order!');
  });

  test('requires checkout information before continuing', async ({ inventoryPage, page }) => {
    await inventoryPage.addBackpackToCart();
    await inventoryPage.openCart();
    await inventoryPage.startCheckout();
    await page.getByTestId('continue').click();
    await expect(page.getByTestId('error')).toContainText('First Name is required');
  });
});
