import { router } from 'expo-router';
import { useState } from 'react';
import { AppText } from '@/components/text';
import { Button } from '@/components/button';
import { Screen } from '@/components/screen';
import { t } from '@/i18n';

export default function SaveResults() {
  const [saved, setSaved] = useState(false);
  return (
    <Screen
      title={t('save.title')}
      footer={
        saved ? (
          <>
            <Button
              label={t('save.email')}
              variant="secondary"
              onPress={() => router.push('/auth/email')}
            />
            <Button label={t('common.done')} onPress={() => router.replace('/decide/summary')} />
          </>
        ) : (
          <Button label={t('save.cta')} onPress={() => setSaved(true)} />
        )
      }
    >
      <AppText muted>{saved ? t('save.done') : t('save.body')}</AppText>
    </Screen>
  );
}
