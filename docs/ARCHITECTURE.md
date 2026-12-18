# Architecture

The framework uses Playwright Test, TypeScript, Page Objects, test-scoped fixtures, and small utility classes.

- `src/fixtures`: dependency-injected UI/API fixtures.
- `src/hooks`: login/logout and API context lifecycle.
- `src/pages`: user-facing page objects.
- `src/components`: shared reusable UI elements.
- `src/api`: typed API client layers.
- `src/utils`: focused utility functions.
- `config`: environment and test-data configuration.
- `tests`: UI/API specifications.

UI and API fixtures are deliberately separate. Tests do not start browser/API resources themselves.
