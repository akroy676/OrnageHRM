# Framework Setup

1. Install Node.js 20+.
2. Run `npm install`.
3. Run `npx playwright install chromium`.
4. Copy `.env.example` to `.env`.
5. Set `BASE_URL`, `API_BASE_URL`, `ORANGEHRM_USERNAME`, and `ORANGEHRM_PASSWORD`.
6. Run `npm run typecheck`.
7. Run `npm run test:ui`.

Use DEV/QA/UAT values in `ENVIRONMENT`, but keep environment secrets in `.env`.
