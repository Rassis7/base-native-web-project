import { apiClient } from '@/shared/api';
import type { AuthTokens } from '@/shared/session';

import type { LoginCredentials } from '../types/auth';

export const AuthService = {
  login(credentials: LoginCredentials, signal?: AbortSignal): Promise<AuthTokens> {
    return apiClient.post<AuthTokens>('/auth/login', credentials, { signal });
  },

  refresh(refreshToken: string): Promise<AuthTokens> {
    return apiClient.post<AuthTokens>('/auth/refresh', { refreshToken }, {
      skipAuthHeader: true,
      skipAuthRetry: true,
    });
  },

  logout(): Promise<void> {
    return apiClient.post<void>('/auth/logout', undefined, { skipAuthRetry: true });
  },
};
