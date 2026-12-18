# Implementation Planner

## Roadmap
1. Establish configuration and TypeScript/Playwright setup.
2. Create UI and API fixtures plus centralized hooks.
3. Add Page Objects and reusable utilities.
4. Add API clients and typed models.
5. Add representative UI/API tests.
6. Add Copilot instructions and agents.
7. Document setup and execution.
8. Install, compile, and validate.

## Dependencies
- Configuration is used by Playwright and both fixtures.
- UI fixtures depend on login/logout hooks and Page Objects.
- API fixtures depend on APIRequestContext and API clients.
- Specs import only UI or API fixtures, never both.

## Hook strategy
UI tests use an auto fixture that logs in before each test and attempts logout afterward. API tests create a separate request context and dispose it afterward. UI fixtures never run for API tests.

## Future enhancements
Add verified API contracts, Leave and PIM workflows, environment-specific files, CI reporting, and test-data cleanup after application behavior is confirmed.

## Implementation status
- Framework scaffold, configuration, fixtures, hooks, Page Objects, utilities, API clients, tests, and documentation are implemented.
- TypeScript compilation passed.
- API smoke tests passed: 2/2.
- UI login/dashboard/PIM tests passed: 3/3.
- Combined suite passed: 5/5.
- Verified limitation: OrangeHRM API endpoints and payload contracts were not assumed; authenticated API coverage remains a future addition after contract inspection.
