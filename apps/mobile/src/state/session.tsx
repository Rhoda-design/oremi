import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import type { Answers } from '@oremi/shared';
import { initialState, makeActions, type Actions, type SessionState } from './actions';

interface Ctx {
  state: SessionState;
  actions: Actions;
}

const SessionContext = createContext<Ctx | null>(null);

export function SessionProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<SessionState>(initialState);
  const value = useMemo(() => ({ state, actions: makeActions(setState) }), [state]);
  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession(): Ctx {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error('useSession must be used inside SessionProvider');
  return ctx;
}

export type { Answers };
