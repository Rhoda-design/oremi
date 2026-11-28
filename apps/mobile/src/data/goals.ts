import type { Key } from '@/i18n';
import type { Intent } from '@/state/actions';
import { IMAGES } from './images';

export const GOALS: {
  id: Intent;
  label: Key;
  sub: Key;
  alt: Key;
  image: number;
  href: '/decide/profile' | '/calendar' | '/community';
}[] = [
  {
    id: 'choose',
    label: 'goal.methods',
    sub: 'goal.methods.sub',
    alt: 'goal.img.methods',
    image: IMAGES.goalMethods,
    href: '/decide/profile',
  },
  {
    id: 'cycle',
    label: 'goal.cycle',
    sub: 'goal.cycle.sub',
    alt: 'goal.img.cycle',
    image: IMAGES.goalCycle,
    href: '/calendar',
  },
  {
    id: 'community',
    label: 'goal.community',
    sub: 'goal.community.sub',
    alt: 'goal.img.community',
    image: IMAGES.goalCommunity,
    href: '/community',
  },
];
