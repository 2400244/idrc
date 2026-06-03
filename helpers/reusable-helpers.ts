import { Page } from '@playwright/test';

export async function loginScenario(
  page: Page,
  params: { Email: string; Password: string; URL: string }
): Promise<void> {
  await page.goto(params.URL);
  await page.getByRole('link', { name: 'Log in' }).click();
  await page.locator('#Email').fill(params.Email);
  await page.locator('#Password').fill(params.Password);
  await page.getByRole('button', { name: 'Log in' }).click();
}

export async function orderProduct(
  page: Page,
  params: { ProductLinkName: string; Quantity: string }
): Promise<void> {
  await page.getByRole('link', { name: params.ProductLinkName }).click();
  await page.locator('[name="addtocart"]').first().click();
  await page.locator('#addtocart_quantity').fill(params.Quantity);
  await page.getByRole('button', { name: 'Add to cart' }).click();
}

export async function checkoutProcess(
  page: Page,
  params: { ShippingMethod: string; PaymentMethod: string }
): Promise<void> {
  await page.getByRole('button', { name: 'Checkout' }).click();
  await page.locator(`[value="${params.ShippingMethod}"]`).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.locator(`[value="${params.PaymentMethod}"]`).check();
  await page.getByRole('button', { name: 'Continue' }).click();
}

export async function confirmation(
  page: Page,
  params: Record<string, unknown>
): Promise<void> {
  await page.getByRole('button', { name: 'Confirm' }).click();
}
