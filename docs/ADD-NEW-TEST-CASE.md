# Add a New Test Case

## Add a UI test
1. Create a spec under the matching folder in `tests/ui`.
2. Import `test` and `expect` from `src/fixtures/ui.fixture`.
3. Request a reusable Page Object or utility fixture.
4. Perform actions through the Page Object or Playwright locator.
5. Add a meaningful assertion.
6. Run `npx playwright test path/to/spec.ts`.

Example:
```ts
import { test, expect } from '../../../src/fixtures/ui.fixture';

test('Dashboard is visible', async ({ dashboardPage }) => {
  await expect(dashboardPage.dashboardHeader).toBeVisible();
});
```

## Add an API test
1. Verify the endpoint and payload first.
2. Create or extend a client in `src/api`.
3. Create a spec under `tests/api`.
4. Import the API fixture.
5. Validate status and typed response data.

No change to global hooks or configuration is needed for normal test additions.
