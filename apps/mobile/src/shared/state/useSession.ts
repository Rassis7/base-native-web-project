import { useAtom, useSetAtom } from 'jotai';
import { useCallback } from 'react';

import { sessionStorage, type Session } from '@/shared/session';

import { sessionAtom, sessionHydratedAtom } from './sessionAtom';

export function useSession() {
  const [session, setSession] = useAtom(sessionAtom);
  const setHydrated = useSetAtom(sessionHydratedAtom);

  const hydrate = useCallback(async () => {
    const stored = await sessionStorage.load();
    if (stored) {
      setSession(stored);
    }
    setHydrated(true);
  }, [setSession, setHydrated]);

  const signIn = useCallback(
    async (next: Session) => {
      setSession(next);
      await sessionStorage.save(next);
    },
    [setSession],
  );

  const signOut = useCallback(async () => {
    setSession(null);
    await sessionStorage.save(null);
  }, [setSession]);

  return { session, hydrate, signIn, signOut };
}
