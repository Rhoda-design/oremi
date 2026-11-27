import { router } from 'expo-router';
import { AppText } from '@/components/text';
import { Button } from '@/components/button';
import { Screen } from '@/components/screen';
import { SampleBadge } from '@/components/sample-badge';
import { t } from '@/i18n';

export default function Under18() {
  return (
    <Screen
      pageTitle={t('under18.title')}
      back={false}
      footer={<Button label={t('under18.close')} onPress={() => router.replace('/')} />}
    >
      <AppText variant="title">{t('under18.title')}</AppText>
      <AppText muted>{t('under18.body')}</AppText>
      <SampleBadge />
      <AppText variant="small" muted>
        {t('under18.note')}
      </AppText>
    </Screen>
  );
}
