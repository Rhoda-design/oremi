import { router } from 'expo-router';
import { AppText } from '@/components/text';
import { Button } from '@/components/button';
import { Choice } from '@/components/choice';
import { Screen } from '@/components/screen';
import type { Key } from '@/i18n';
import { t } from '@/i18n';
import { useSession } from '@/state/session';

const OPTIONS: { id: string; label: Key }[] = [
  { id: 'none', label: 'cal.method.none' },
  { id: 'pill', label: 'cal.method.pill' },
  { id: 'inject', label: 'cal.method.inject' },
  { id: 'implant', label: 'cal.method.implant' },
  { id: 'iud', label: 'cal.method.iud' },
  { id: 'condom', label: 'cal.method.condom' },
];

export default function CycleMethod() {
  const { state, actions } = useSession();
  return (
    <Screen
      title={t('cal.title')}
      footer={
        <Button
          label={t('cal.continue')}
          disabled={!state.cycle.method}
          onPress={() => router.push('/calendar/conditions')}
        />
      }
    >
      <AppText variant="small" muted>
        {t('cal.step', { current: '3', total: '4' })}
      </AppText>
      <AppText variant="title">{t('cal.method.title')}</AppText>
      {OPTIONS.map((o) => (
        <Choice
          key={o.id}
          label={t(o.label)}
          selected={state.cycle.method === o.id}
          onPress={() => actions.setCycle({ method: o.id })}
        />
      ))}
    </Screen>
  );
}
