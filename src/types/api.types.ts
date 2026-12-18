export interface ApiResponseBody {
  [key: string]: unknown;
}

export interface ApiRequestOptions {
  path: string;
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  data?: unknown;
  headers?: Record<string, string>;
}
