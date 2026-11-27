import { useSession } from '@/state/session';

// Dev switch only. Real network detection needs NetInfo, which is not in the approved stack yet.
export function useOnline(): boolean {
  return !useSession().state.devOffline;
}
