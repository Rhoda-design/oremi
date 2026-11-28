import type { Key } from '@/i18n';
import type { Intent } from '@/state/actions';

export const INTENTS: {
  id: Intent;
  label: Key;
  sub: Key;
  href: '/decide/profile' | '/ec-guide' | '/checkin';
}[] = [
  { id: 'choose', label: 'intent.choose', sub: 'intent.choose.sub', href: '/decide/profile' },
  { id: 'ec', label: 'intent.ec', sub: 'intent.ec.sub', href: '/ec-guide' },
  { id: 'problem', label: 'intent.problem', sub: 'intent.problem.sub', href: '/checkin' },
];
