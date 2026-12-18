import { Locator, Page } from '@playwright/test';

export class DashboardPage {
  readonly dashboardHeader: Locator;

  constructor(private readonly page: Page) {
    this.dashboardHeader = page.getByRole('heading', { name: 'Dashboard', exact: true });
  }

  async open(): Promise<void> {
    await this.page.goto('/web/index.php/dashboard/index');
  }
}
