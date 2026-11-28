import { router } from 'expo-router';
import { AppText } from '@/components/text';
import { Button } from '@/components/button';
import { Choice } from '@/components/choice';
import { Screen } from '@/components/screen';
import type { Key } from '@/i18n';
import { t } from '@/i18n';
import { useSession } from '@/state/session';

const OPTIONS: { id: string; label: Key }[] = [
  { id: 'none', label: 'cal.cond.none' },
  { id: 'pcos', label: 'cal.cond.pcos' },
  { id: 'endo', label: 'cal.cond.endo' },
  { id: 'fibroids', label: 'cal.cond.fibroids' },
  { id: 'other', label: 'cal.cond.other' },
];

export default function Conditions() {
  const { state, actions } = useSession();
  const list = state.cycle.conditions;
  const toggle = (id: string) =>
    actions.setCycle({
      conditions:
        id === 'none'
          ? ['none']
          : list.includes(id)
            ? list.filter((x) => x !== id)
            : [...list.filter((x) => x !== 'none'), id],
    });
  return (
    <Screen
      title={t('cal.title')}
      footer={
        <Button
          label={t('cal.continue')}
          disabled={list.length === 0}
          onPress={() => router.push('/calendar/calculating')}
        />
      }
    >
      <AppText variant="small" muted>
        {t('cal.step', { current: '4', total: '4' })}
      </AppText>
      <AppText variant="title">{t('cal.cond.title')}</AppText>
      <AppText muted>{t('cal.cond.body')}</AppText>
      {OPTIONS.map((o) => (
        <Choice
          key={o.id}
          multi
          label={t(o.label)}
          selected={list.includes(o.id)}
          onPress={() => toggle(o.id)}
        />
      ))}
    </Screen>
  );
}
