import { test as base, expect, APIRequestContext } from '@playwright/test';
import { config } from '../../config/config';
import { EmployeeApiClient } from '../api/services/EmployeeApiClient';
import { AdminApiClient } from '../api/services/AdminApiClient';
import { AuthenticationClient } from '../api/clients/AuthenticationClient';
import { cleanupApiContext } from '../hooks/api.hooks';

type ApiFixtures = {
  apiContext: APIRequestContext;
  apiClient: AuthenticationClient;
  authenticationClient: AuthenticationClient;
  employeeApiClient: EmployeeApiClient;
  adminApiClient: AdminApiClient;
};

export const test = base.extend<ApiFixtures>({
  apiContext: async ({ playwright }, use) => {
    const apiContext = await playwright.request.newContext({
      baseURL: config.apiBaseUrl,
      ignoreHTTPSErrors: true,
      extraHTTPHeaders: { Accept: 'application/json' }
    });
    await use(apiContext);
    await cleanupApiContext(apiContext);
  },
  apiClient: async ({ apiContext }, use) => use(new AuthenticationClient(apiContext)),
  authenticationClient: async ({ apiContext }, use) => use(new AuthenticationClient(apiContext)),
  employeeApiClient: async ({ apiContext }, use) => use(new EmployeeApiClient(apiContext)),
  adminApiClient: async ({ apiContext }, use) => use(new AdminApiClient(apiContext))
});

export { expect };
