# UI Automation Guide

UI specs import `{ test, expect }` from `src/fixtures/ui.fixture.ts`.

```ts
import { test, expect } from '../../../src/fixtures/ui.fixture';

test('PIM navigation works', async ({ authenticatedPage, navigation, page }) => {
  await navigation.open('PIM');
  await expect(page).toHaveURL(/pim/);
});
```

Prefer accessible locators. Reuse Page Objects and fixtures. Do not add sleeps or initialize browsers in specs.

UI specs are unauthenticated by default. Request `authenticatedPage` only when the test needs an authenticated session:

```ts
test('Admin is available after login', async ({ authenticatedPage, navigation, adminPage, page }) => {
  await navigation.open('Admin');
  await expect(page).toHaveURL(/admin/);
  await expect(adminPage.heading).toBeVisible();
});
```
