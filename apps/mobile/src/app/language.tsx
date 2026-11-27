import { router } from 'expo-router';
import { AppText } from '@/components/text';
import { Button } from '@/components/button';
import { Choice } from '@/components/choice';
import { Screen } from '@/components/screen';
import { t } from '@/i18n';

export default function Language() {
  return (
    <Screen
      title={t('language.title')}
      footer={<Button label={t('common.continue')} onPress={() => router.push('/promise')} />}
    >
      <Choice label={t('language.en')} selected onPress={() => undefined} />
      <AppText variant="small" muted>
        {t('language.note')}
      </AppText>
    </Screen>
  );
}
