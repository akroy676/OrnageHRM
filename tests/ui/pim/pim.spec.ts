import { test, expect } from '../../../src/fixtures/ui.fixture';

test.describe('PIM', () => {
  test('PIM navigation is available', async ({ authenticatedPage, navigation, pimPage, page }) => {
    await navigation.open('PIM');
    await expect(page).toHaveURL(/pim/);
    await pimPage.open();
    await expect(pimPage.heading).toBeVisible();
  });
});
