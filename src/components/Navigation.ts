import { Locator, Page } from '@playwright/test';

export class Navigation {
  constructor(private readonly page: Page) {}

  menu(name: 'Admin' | 'PIM' | 'Leave' | 'Dashboard'): Locator {
    return this.page.getByRole('link', { name, exact: true });
  }

  async open(name: 'Admin' | 'PIM' | 'Leave' | 'Dashboard'): Promise<void> {
    await this.menu(name).click();
  }
}
