import { test, expect } from '../../../src/fixtures/ui.fixture';

test.describe('Login', () => {
  test('login page exposes its primary controls', async ({ loginPage, page }) => {
    await loginPage.open();

    await expect(loginPage.username).toBeVisible();
    await expect(loginPage.password).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
    await expect(loginPage.forgotPasswordLink).toBeVisible();
    await expect(page).toHaveURL(/auth\/login/);
  });

  test('authenticated user can view the dashboard', async ({ authenticatedPage, dashboardPage }) => {
    await expect(dashboardPage.dashboardHeader).toBeVisible();
  });

  test('forgot password link opens password reset', async ({ loginPage, page }) => {
    await loginPage.open();
    await loginPage.openPasswordReset();

    await expect(page).toHaveURL(/auth\/requestPasswordResetCode/);
  });
});
