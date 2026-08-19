import { atom } from 'jotai';

import type { Session } from '@/shared/session';

export const sessionAtom = atom<Session | null>(null);

export const isAuthenticatedAtom = atom((get) => get(sessionAtom) !== null);

export const sessionHydratedAtom = atom(false);
