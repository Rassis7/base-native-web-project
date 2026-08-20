import { Platform } from 'react-native';

import { sessionManager } from '@/shared/state';

import type { TokenProvider } from './types';

export const sessionTokenProvider: TokenProvider = {
  getAccessToken: () => {
    if (Platform.OS === 'web') {
      return Promise.resolve(null);
    }
    return Promise.resolve(sessionManager.getAccessToken());
  },

  refreshAccessToken: () => {
    if (Platform.OS === 'web') {
      return Promise.resolve(null);
    }
    return sessionManager.refreshAccessToken();
  },
};
