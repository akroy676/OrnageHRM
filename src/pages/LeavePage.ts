import { Locator, Page } from '@playwright/test';

export class LeavePage {
  readonly heading: Locator;
  constructor(private readonly page: Page) {
    this.heading = page.getByRole('heading', { name: 'Leave', exact: true });
  }

  async open(): Promise<void> {
    await this.heading.waitFor();
  }
}
