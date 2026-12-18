import { Locator, Page } from '@playwright/test';

export class PIMPage {
  readonly heading: Locator;
  constructor(private readonly page: Page) {
    this.heading = page.getByRole('heading', { name: 'PIM', exact: true });
  }

  async open(): Promise<void> {
    await this.heading.waitFor();
  }
}
