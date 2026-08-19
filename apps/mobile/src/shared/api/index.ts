import { env } from '@/shared/config/env';
import { ApiClient } from './client';
import { sessionTokenProvider } from './tokenProvider';
import type { TokenProvider } from './types';

export { ApiClient } from './client';
export { ApiError } from './errors';
export type { ApiRequestOptions, HttpMethod, TokenProvider } from './types';

export function createApiClient(
  baseUrl: string,
  tokenProvider?: TokenProvider,
): ApiClient {
  return new ApiClient(baseUrl, tokenProvider);
}

export const apiClient = createApiClient(env.apiBaseUrl, sessionTokenProvider);
