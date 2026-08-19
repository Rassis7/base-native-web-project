import { useState } from 'react';

import { AuthService } from '../services/AuthService';
import type { LoginCredentials, Session } from '../types/auth';

export function useLogin() {
  const [session, setSession] = useState<Session | null>(null);

  const login = async (credentials: LoginCredentials) => {
    const result = await AuthService.login(credentials);
    setSession(result);
  };

  return { login, session };
}
