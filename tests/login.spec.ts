import { test, expect } from '../fixtures/baseTest';
import credentials from '../test-data/credentials.json';

test.describe('Login', () => {
  test('allows a valid user to sign in and view inventory', async ({ loginPage, page }) => {
    await loginPage.login(credentials.valid.username, credentials.valid.password);
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.getByTestId('title')).toHaveText('Products');
  });

  for (const scenario of credentials.invalid) {
    test(`rejects invalid credentials: ${scenario.username || 'empty username'}`, async ({ loginPage }) => {
      await loginPage.login(scenario.username, scenario.password);
      await loginPage.expectLoginError(scenario.expectedError);
    });
  }

  test('shows an error when password is missing', async ({ loginPage }) => {
    await loginPage.login(credentials.valid.username, '');
    await loginPage.expectLoginError('Password is required');
  });
});
