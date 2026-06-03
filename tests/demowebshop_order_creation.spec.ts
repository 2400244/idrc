import { test, expect } from '@playwright/test';
import { loginScenario } from '../helpers/reusable-helpers';
import { orderProduct } from '../helpers/reusable-helpers';
import { checkoutProcess } from '../helpers/reusable-helpers';
import { confirmation } from '../helpers/reusable-helpers';

test.describe('DemoWebShop_Order_Creation|Buiseness Parameters|RTB', () => {
  let capturedQuantityNo: string;
  let capturedOrderNumber: string;

  test.beforeEach(async ({ page }) => {
    await loginScenario(page, {
      Email: 'Test4711@gmail.com',
      Password: process.env.PASS ?? '',
      URL: 'https://demowebshop.tricentis.com/'
    });
  });

  test('Order creation with business parameters and verification', async ({ page }) => {
    await page.waitForTimeout(15000); // TODO: verify this wait is still needed

    capturedQuantityNo = '23';

    await orderProduct(page, {
      ProductLinkName: 'APPAREL & SHOES',
      Quantity: capturedQuantityNo
    });

    await test.step('Start Checkout', async () => {
      await page.waitForTimeout(10000); // TODO: verify this wait is still needed

      await page.getByRole('link', { name: 'shopping cart' }).click();

      await page.locator('[name="discountcouponcode"]').fill(process.env.DISCOUNT_NAME ?? '');
    });

    await checkoutProcess(page, {
      ShippingMethod: 'Ground',
      PaymentMethod: 'Credit Card'
    });

    await test.step('Verification of Prices', async () => {
      await test.step('Verification of Prices', async () => {
        await expect(page.locator('.cart-total')).toBeVisible();
      });
    });

    await confirmation(page, {});

    await test.step('Verification of Success', async () => {
      await expect(page.locator(':text("Your order has been successfully processed!")')).toBeVisible();
    });

    await test.step('Navigate to My Orders', async () => {
      await page.locator('.account').click();

      await page.getByRole('link', { name: 'Orders' }).click();
    });

    await test.step('Check Order', async () => {
      const orderNumberLocator = page.locator(':text("Order Number:")');
      const orderText = await orderNumberLocator.textContent();
      capturedOrderNumber = orderText?.replace('Order Number:', '').trim() ?? '';
      
      await expect(orderNumberLocator).toBeVisible();
    });
  });

  test.afterEach(async ({ page }) => {
    await page.locator(':text("Log out")').click();

    await expect(page.locator(':text("Log in")')).toBeVisible();

    await page.close();
  });
});
