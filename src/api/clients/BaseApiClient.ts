import { APIRequestContext, APIResponse } from '@playwright/test';
import { ApiRequestOptions, ApiResponseBody } from '../../types/api.types';
import { Logger } from '../../utils/Logger';
import { redactSensitiveData } from '../../utils/ApiUtils';

export class BaseApiClient {
  constructor(protected readonly apiContext: APIRequestContext) {}

  async request<T extends ApiResponseBody | unknown>(options: ApiRequestOptions): Promise<{ response: APIResponse; body: T }> {
    const response = await this.apiContext.fetch(options.path, {
      method: options.method,
      data: options.data,
      headers: options.headers
    });
    let body: T;
    try {
      body = await response.json() as T;
    } catch {
      body = await response.text() as T;
    }
    Logger.info(`${options.method} ${options.path} -> ${response.status()}`);
    Logger.info(JSON.stringify(redactSensitiveData(body)));
    return { response, body };
  }
}
