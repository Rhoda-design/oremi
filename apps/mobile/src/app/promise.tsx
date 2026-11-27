import { router } from 'expo-router';
import { AppText } from '@/components/text';
import { Button } from '@/components/button';
import { Screen } from '@/components/screen';
import { t } from '@/i18n';

export default function PromiseScreen() {
  return (
    <Screen
      pageTitle={t('promise.title')}
      quickExit
      back
      footer={<Button label={t('promise.cta')} onPress={() => router.push('/age')} />}
    >
      <AppText variant="title">{t('promise.title')}</AppText>
      <AppText muted>{t('promise.body')}</AppText>
    </Screen>
  );
}
