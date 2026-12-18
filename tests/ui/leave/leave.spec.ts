import { test, expect } from '../../../src/fixtures/ui.fixture';

test.describe('Leave', () => {
  test('Leave navigation is available', async ({ authenticatedPage, navigation, leavePage, page }) => {
    await navigation.open('Leave');

    await expect(page).toHaveURL(/leave/);
    await leavePage.open();
    await expect(leavePage.heading).toBeVisible();
  });
});
