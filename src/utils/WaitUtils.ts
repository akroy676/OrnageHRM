import { Locator, Page } from '@playwright/test';

export class WaitUtils {
  constructor(private readonly page: Page) {}

  async waitForVisible(locator: Locator): Promise<void> {
    await locator.waitFor({ state: 'visible' });
  }

  async waitForHidden(locator: Locator): Promise<void> {
    await locator.waitFor({ state: 'hidden' });
  }

  async waitForUrlContains(value: string): Promise<void> {
    await this.page.waitForURL((url) => url.toString().includes(value));
  }
}
