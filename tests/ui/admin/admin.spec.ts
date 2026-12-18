import { test, expect } from '../../../src/fixtures/ui.fixture';

test.describe('Admin', () => {
  test('Admin navigation is available', async ({ authenticatedPage, navigation, adminPage, page }) => {
    await navigation.open('Admin');

    await expect(page).toHaveURL(/admin/);
    await adminPage.open();
    await expect(adminPage.heading).toBeVisible();
  });
});
