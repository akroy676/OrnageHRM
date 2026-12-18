# OrangeHRM Playwright Automation

A beginner-friendly UI and API automation framework built with Playwright and TypeScript.

## Prerequisites
- Node.js 20 or newer
- npm
- A valid OrangeHRM test account

## Setup
```powershell
cd OrangeHRM-Automation
npm install
npx playwright install chromium
Copy-Item .env.example .env
```

Set `ORANGEHRM_PASSWORD` in `.env`. Do not commit `.env`.

## Commands
```powershell
npm run test:ui
npm run test:api
npm run test:all
npm run test:headed
npm run test:debug
npm run test:ui:login
npm run test:ui:pim
npm run test:report
npm run typecheck
```
