import { router } from 'expo-router';
import { doctorHours, isDoctorOnline } from '@oremi/shared';
import { Banner } from '@/components/banner';
import { Button } from '@/components/button';
import { EmptyState } from '@/components/state-views';
import { ListItem } from '@/components/list-item';
import { Screen } from '@/components/screen';
import { t } from '@/i18n';
import { useSession } from '@/state/session';

export default function DoctorInbox() {
  const { state } = useSession();
  const online = isDoctorOnline(new Date(), doctorHours);
  return (
    <Screen
      title={t('doctor.title')}
      needsConnection
      footer={<Button label={t('doctor.new')} onPress={() => router.push('/doctor/compose')} />}
    >
      <Banner text={online ? t('doctor.online') : t('doctor.away')} />
      <Banner text={t('common.notEmergency')} />
      {state.threads.length === 0 ? (
        <EmptyState title={t('empty.threads.title')} body={t('empty.threads.body')} />
      ) : null}
      {state.threads.map((th) => (
        <ListItem
          key={th.id}
          title={th.topic}
          subtitle={th.messages[th.messages.length - 1]?.text}
          onPress={() => router.push(`/doctor/${th.id}`)}
        />
      ))}
    </Screen>
  );
}
