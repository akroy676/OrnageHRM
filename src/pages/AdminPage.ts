import { Locator, Page } from '@playwright/test';

export class AdminPage {
  readonly heading: Locator;
  constructor(private readonly page: Page) {
    this.heading = page.getByRole('heading', { name: 'Admin', exact: true });
  }

  async open(): Promise<void> {
    await this.heading.waitFor();
  }
}
