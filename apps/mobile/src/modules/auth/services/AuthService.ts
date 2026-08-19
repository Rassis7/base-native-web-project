import { apiClient } from '@/shared/api';
import type { Session } from '@/shared/session';

import type { LoginCredentials } from '../types/auth';

export const AuthService = {
  login(credentials: LoginCredentials, signal?: AbortSignal): Promise<Session> {
    return apiClient.post<Session>('/auth/login', credentials, { signal });
  },
};
