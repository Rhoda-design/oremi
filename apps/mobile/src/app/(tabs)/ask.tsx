import { router } from 'expo-router';
import { AppText } from '@/components/text';
import { Banner } from '@/components/banner';
import { Card } from '@/components/card';
import { Screen } from '@/components/screen';
import { useGate } from '@/hooks/use-gate';
import { t } from '@/i18n';

export default function Ask() {
  const gate = useGate();
  return (
    <Screen pageTitle={t('tabs.ask')} back={false}>
      <AppText variant="title">{t('ask.title')}</AppText>
      <Card label={t('ask.oremi')} onPress={() => router.push('/oremi')}>
        <AppText variant="heading">{t('ask.oremi')}</AppText>
        <AppText muted>{t('ask.oremiSub')}</AppText>
      </Card>
      <Card label={t('ask.doctor')} onPress={() => gate('/doctor')}>
        <AppText variant="heading">{t('ask.doctor')}</AppText>
        <AppText muted>{t('ask.doctorSub')}</AppText>
      </Card>
      <Banner text={t('common.notEmergency')} />
    </Screen>
  );
}
