import { test, expect } from '../../../src/fixtures/ui.fixture';

test.describe('Dashboard', () => {
  test('dashboard is available after login', async ({ authenticatedPage, dashboardPage, page }) => {
    await expect(dashboardPage.dashboardHeader).toBeVisible();
    await expect(page).toHaveURL(/dashboard/);
  });
});
