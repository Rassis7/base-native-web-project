import { apiClient } from '@/shared/api';
import type { LoginCredentials, Session } from '../types/auth';

export const AuthService = {
  login(credentials: LoginCredentials, signal?: AbortSignal): Promise<Session> {
    return apiClient.post<Session>('/auth/login', credentials, { signal });
  },
};
