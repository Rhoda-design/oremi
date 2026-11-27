import { router } from 'expo-router';
import { getMethod } from '@oremi/shared';
import { AppText } from '@/components/text';
import { Card } from '@/components/card';
import { ListItem } from '@/components/list-item';
import { Screen } from '@/components/screen';
import { useGate } from '@/hooks/use-gate';
import { t } from '@/i18n';
import { useSession } from '@/state/session';

export default function Care() {
  const { state } = useSession();
  const gate = useGate();
  return (
    <Screen pageTitle={t('tabs.care')} back={false}>
      <AppText variant="title">{t('care.title')}</AppText>
      <Card label={t('care.checkin')} onPress={() => router.push('/checkin')}>
        <AppText variant="heading">{t('care.checkin')}</AppText>
      </Card>
      <ListItem title={t('care.reminders')} onPress={() => gate('/reminders')} />
      {state.reminders.length === 0 ? <AppText muted>{t('care.noReminders')}</AppText> : null}
      {state.reminders.map((r) => (
        <ListItem
          key={r.id}
          title={getMethod(r.method)?.name ?? r.method}
          subtitle={r.schedule}
          onPress={() => gate('/reminders')}
        />
      ))}
    </Screen>
  );
}
