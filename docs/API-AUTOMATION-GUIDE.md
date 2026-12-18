# API Automation Guide

API specs import `{ test, expect }` from `src/fixtures/api.fixture.ts`. The fixture creates an API request context and exposes reusable API clients.

OrangeHRM API contracts are not assumed in this scaffold. Endpoints and payloads must be verified from application behavior or official documentation before adding authenticated tests. The current API test verifies that the configured login page is reachable and demonstrates the independent API fixture.
