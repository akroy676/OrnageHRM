import { FullConfig } from '@playwright/test';

export default async function globalSetup(_config: FullConfig): Promise<void> {
  if (!process.env.ORANGEHRM_PASSWORD) {
    throw new Error('Set ORANGEHRM_PASSWORD in .env before running UI tests.');
  }
}
