import { APIRequestContext } from '@playwright/test';
import { BaseApiClient } from './BaseApiClient';
import { ApiResponseBody } from '../../types/api.types';

export class AuthenticationClient extends BaseApiClient {
  constructor(apiContext: APIRequestContext) {
    super(apiContext);
  }

  async get(path: string): Promise<{ response: import('@playwright/test').APIResponse; body: ApiResponseBody | unknown }> {
    return this.request<ApiResponseBody | unknown>({
      method: 'GET',
      path
    });
  }
}
