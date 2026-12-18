# OrangeHRM Playwright Framework Instructions

- Follow the architecture in docs/ARCHITECTURE.md.
- Keep tests readable and prefer Playwright locators and assertions.
- Never hardcode credentials or expose passwords, tokens, cookies, or headers in logs.
- Reuse UI and API fixtures; do not initialize Page Objects or API clients inside test specs.
- Never invent UI locators or API endpoints/request contracts. Inspect first.
- Prefer getByRole, getByLabel, getByPlaceholder, getByText, and getByTestId.
- Do not add sleeps or unnecessary waits.
- Keep common framework code simple and avoid unnecessary abstractions.
