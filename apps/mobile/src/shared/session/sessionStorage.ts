import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

import type { Session } from './types';

const SESSION_KEY = 'auth.session';

export const sessionStorage = {
  async load(): Promise<Session | null> {
    if (Platform.OS === 'web') {
      return null;
    }

    const raw = await SecureStore.getItemAsync(SESSION_KEY);
    if (!raw) {
      return null;
    }

    try {
      return JSON.parse(raw) as Session;
    } catch {
      return null;
    }
  },

  async save(session: Session | null): Promise<void> {
    if (Platform.OS === 'web') {
      return;
    }

    if (session === null) {
      await SecureStore.deleteItemAsync(SESSION_KEY);
      return;
    }

    await SecureStore.setItemAsync(SESSION_KEY, JSON.stringify(session));
  },
};
