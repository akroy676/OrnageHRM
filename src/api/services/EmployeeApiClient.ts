import { APIRequestContext } from '@playwright/test';
import { BaseApiClient } from '../clients/BaseApiClient';
import { ApiResponseBody } from '../../types/api.types';

export class EmployeeApiClient extends BaseApiClient {
  constructor(apiContext: APIRequestContext) {
    super(apiContext);
  }

  async get(path: string): Promise<ApiResponseBody | unknown> {
    const result = await this.request<ApiResponseBody | unknown>({
      method: 'GET',
      path
    });
    return result.body;
  }
}
