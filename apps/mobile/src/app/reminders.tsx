import { Redirect, router } from 'expo-router';
import { useState } from 'react';
import { methods } from '@oremi/shared';
import { AppText } from '@/components/text';
import { Banner } from '@/components/banner';
import { Button } from '@/components/button';
import { Choice } from '@/components/choice';
import { Screen } from '@/components/screen';
import { SCHEDULES } from '@/data/questions';
import { t } from '@/i18n';
import { useSession } from '@/state/session';

export default function Reminders() {
  const { state, actions } = useSession();
  const [method, setMethod] = useState('');
  const [schedule, setSchedule] = useState('');
  if (!state.signedIn)
    return <Redirect href={{ pathname: '/auth/phone', params: { next: '/reminders' } }} />;
  const save = () => {
    actions.addReminder({ method, schedule });
    router.replace('/care');
  };
  return (
    <Screen
      title={t('reminders.title')}
      footer={<Button label={t('reminders.add')} disabled={!method || !schedule} onPress={save} />}
    >
      <Banner text={t('reminders.preview')} />
      <AppText variant="heading">{t('reminders.method')}</AppText>
      {methods.map((m) => (
        <Choice
          key={m.id}
          label={m.name}
          selected={method === m.id}
          onPress={() => setMethod(m.id)}
        />
      ))}
      <AppText variant="heading">{t('reminders.schedule')}</AppText>
      {SCHEDULES.map((s) => (
        <Choice
          key={s.id}
          label={t(s.key)}
          selected={schedule === t(s.key)}
          onPress={() => setSchedule(t(s.key))}
        />
      ))}
      <AppText variant="small" muted>
        {t('reminders.notice')}
      </AppText>
    </Screen>
  );
}
