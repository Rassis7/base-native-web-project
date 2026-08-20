import { getDefaultStore } from 'jotai';

import { refreshTokenStorage, type AuthTokens } from '@/shared/session';

import { sessionAtom, sessionHydratedAtom } from './sessionAtom';

type RefreshFn = (refreshToken: string) => Promise<AuthTokens>;

const store = getDefaultStore();

let refreshFn: RefreshFn | undefined;
let refreshPromise: Promise<string | null> | undefined;

async function refreshTokens(): Promise<string | null> {
  const stored = await refreshTokenStorage.load();
  if (!stored || !refreshFn) {
    await sessionManager.clear();
    return null;
  }

  try {
    const tokens = await refreshFn(stored);
    await sessionManager.setTokens(tokens);
    return tokens.accessToken;
  } catch {
    await sessionManager.clear();
    return null;
  }
}

export const sessionManager = {
  configure(fn: RefreshFn): void {
    refreshFn = fn;
  },

  getAccessToken(): string | null {
    return store.get(sessionAtom);
  },

  async setTokens(tokens: AuthTokens): Promise<void> {
    store.set(sessionAtom, tokens.accessToken);
    await refreshTokenStorage.save(tokens.refreshToken);
  },

  refreshAccessToken(): Promise<string | null> {
    if (!refreshPromise) {
      refreshPromise = refreshTokens().finally(() => {
        refreshPromise = undefined;
      });
    }
    return refreshPromise;
  },

  async clear(): Promise<void> {
    store.set(sessionAtom, null);
    await refreshTokenStorage.remove();
  },

  async hydrate(): Promise<void> {
    const stored = await refreshTokenStorage.load();
    if (stored) {
      await this.refreshAccessToken();
    }
    store.set(sessionHydratedAtom, true);
  },
};
