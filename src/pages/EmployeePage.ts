import { Locator, Page } from '@playwright/test';

export class EmployeePage {
  readonly heading: Locator;
  constructor(private readonly page: Page) {
    this.heading = page.getByRole('heading', { name: 'Employee List', exact: true });
  }
}
