import { getDefaultStore } from 'jotai';
import { Platform } from 'react-native';

import { sessionAtom } from '@/shared/state';

import type { TokenProvider } from './types';

export const sessionTokenProvider: TokenProvider = {
  getAccessToken: () => {
    if (Platform.OS === 'web') {
      return Promise.resolve(null);
    }

    const session = getDefaultStore().get(sessionAtom);
    return Promise.resolve(session?.accessToken ?? null);
  },

  refreshAccessToken: () => Promise.resolve(null),
};
