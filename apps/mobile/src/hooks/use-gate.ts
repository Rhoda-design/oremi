import { router } from 'expo-router';
import { useSession } from '@/state/session';

// Pages that need an account send her to sign-in first, then back to where she was going.
export function useGate() {
  const { state } = useSession();
  return (href: string) => {
    if (state.signedIn) router.push(href as never);
    else router.push({ pathname: '/auth/phone', params: { next: href } } as never);
  };
}
