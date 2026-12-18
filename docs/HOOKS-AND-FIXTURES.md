# Hooks and Fixtures

## UI lifecycle
For every test imported from `ui.fixture.ts`, Playwright creates an isolated browser page:
1. Read credentials from environment configuration.
2. Open the login page.
3. Log in.
4. Wait for the dashboard URL.
5. Supply Page Objects and utilities to the test.
6. Attempt logout.
7. Let Playwright close the context.

Failure screenshots and traces are configured in `playwright.config.ts`.

## API lifecycle
API tests receive an isolated `APIRequestContext`. No browser or UI login is performed. The context is disposed after the test.
