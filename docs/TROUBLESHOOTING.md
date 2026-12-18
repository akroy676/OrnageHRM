# Troubleshooting

## Missing password
Create `.env` and set `ORANGEHRM_PASSWORD`.

## Login wait fails
Confirm `BASE_URL` and credentials. Open the trace or HTML report.

## Chromium missing
Run `npx playwright install chromium`.

## TypeScript errors
Run `npm run typecheck` and inspect the reported file and line.

## Report
Run `npm run test:report` after a test run.
