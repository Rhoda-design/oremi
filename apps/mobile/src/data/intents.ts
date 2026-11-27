import type { Key } from '@/i18n';
import type { Intent } from '@/state/actions';

export const INTENTS: {
  id: Intent;
  label: Key;
  href: '/decide/profile' | '/ec-guide' | '/checkin';
}[] = [
  { id: 'choose', label: 'intent.choose', href: '/decide/profile' },
  { id: 'ec', label: 'intent.ec', href: '/ec-guide' },
  { id: 'problem', label: 'intent.problem', href: '/checkin' },
];
