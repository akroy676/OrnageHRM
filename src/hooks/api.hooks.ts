import { APIRequestContext } from '@playwright/test';

export async function cleanupApiContext(apiContext: APIRequestContext): Promise<void> {
  await apiContext.dispose();
}
