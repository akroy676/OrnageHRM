import { APIRequestContext } from '@playwright/test';
import { BaseApiClient } from '../clients/BaseApiClient';

export class AdminApiClient extends BaseApiClient {
  constructor(apiContext: APIRequestContext) {
    super(apiContext);
  }

  async get(path: string): Promise<unknown> {
    const result = await this.request<unknown>({ method: 'GET', path });
    return result.body;
  }
}
