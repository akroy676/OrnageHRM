import { test as base, expect } from '@playwright/test';
import { config } from '../../config/config';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { AdminPage } from '../pages/AdminPage';
import { PIMPage } from '../pages/PIMPage';
import { EmployeePage } from '../pages/EmployeePage';
import { LeavePage } from '../pages/LeavePage';
import { Navigation } from '../components/Navigation';
import { WebUtils } from '../utils/WebUtils';
import { WaitUtils } from '../utils/WaitUtils';
import { TestDataUtils } from '../utils/TestDataUtils';
import { loginBeforeTest, logoutAfterTest } from '../hooks/ui.hooks';

type UiFixtures = {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
  adminPage: AdminPage;
  pimPage: PIMPage;
  employeePage: EmployeePage;
  leavePage: LeavePage;
  navigation: Navigation;
  webUtils: WebUtils;
  waitUtils: WaitUtils;
  testDataUtils: TestDataUtils;
  authenticatedPage: void;
};

export const test = base.extend<UiFixtures>({
  authenticatedPage: async ({ page }, use) => {
    if (!config.password) {
      throw new Error('Set ORANGEHRM_PASSWORD in .env before running UI tests.');
    }
    await loginBeforeTest(page);
    await use();
    await logoutAfterTest(page);
  },
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  dashboardPage: async ({ page }, use) => use(new DashboardPage(page)),
  adminPage: async ({ page }, use) => use(new AdminPage(page)),
  pimPage: async ({ page }, use) => use(new PIMPage(page)),
  employeePage: async ({ page }, use) => use(new EmployeePage(page)),
  leavePage: async ({ page }, use) => use(new LeavePage(page)),
  navigation: async ({ page }, use) => use(new Navigation(page)),
  webUtils: async ({ page }, use) => use(new WebUtils(page)),
  waitUtils: async ({ page }, use) => use(new WaitUtils(page)),
  testDataUtils: async ({}, use) => use(new TestDataUtils())
});

export { expect };
