# Execution Guide

- All UI tests: `npm run test:ui`
- All API tests: `npm run test:api`
- All tests: `npm run test:all`
- Login tests: `npm run test:ui:login`
- PIM tests: `npm run test:ui:pim`
- Headed mode: `npm run test:headed`
- Debug mode: `npm run test:debug`
- Open report: `npm run test:report`
- One file: `npx playwright test tests/ui/login/login.spec.ts`
- One test name: `npx playwright test -g "authenticated user"`

The Playwright VS Code extension can run or debug individual tests by opening the spec file and selecting the run icon.
