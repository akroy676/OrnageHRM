import { test, expect } from '../../../src/fixtures/api.fixture';

test.describe('Application HTTP availability', () => {
  test('login page is reachable', async ({ apiContext }) => {
    const response = await apiContext.get('/web/index.php/auth/login');
    expect(response.status()).toBeLessThan(400);
  });

  test('employee client can use the verified base URL', async ({ employeeApiClient }) => {
    expect(employeeApiClient).toBeTruthy();
  });
});
