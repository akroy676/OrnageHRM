import { Page } from '@playwright/test';
import { config } from '../../config/config';
import { LoginPage } from '../pages/LoginPage';

export async function loginBeforeTest(page: Page): Promise<LoginPage> {
  if (!config.password) {
    throw new Error('Set ORANGEHRM_PASSWORD in .env before running UI tests.');
  }
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login(config.username, config.password);
  await page.waitForURL((url) => url.toString().includes('/dashboard'));
  return loginPage;
}

export async function logoutAfterTest(page: Page): Promise<void> {
  try {
    await page.goto(`${config.baseUrl}/web/index.php/auth/logout`, {
      waitUntil: 'domcontentloaded',
      timeout: 10000
    });
  } catch (error) {
    console.log('Logout cleanup could not complete:', error);
  }
}
