import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { AppText } from '@/components/text';
import { Banner } from '@/components/banner';
import { Button } from '@/components/button';
import { Screen } from '@/components/screen';
import { biometricAvailable, unlockWithBiometrics } from '@/services/biometric';
import { t } from '@/i18n';
import { useSession } from '@/state/session';

export default function Biometric() {
  const { next } = useLocalSearchParams<{ next?: string }>();
  const { actions } = useSession();
  const [unavailable, setUnavailable] = useState(false);
  const finish = () => router.replace((next ?? '/home') as never);
  const enable = async () => {
    if (!(await biometricAvailable())) return setUnavailable(true);
    if (await unlockWithBiometrics(t('auth.bio.prompt')))
      actions.patch({ discretion: { appLock: true, neutralIcon: false, hidePreviews: true } });
    finish();
  };
  return (
    <Screen
      pageTitle={t('auth.bio.title')}
      back={false}
      footer={
        <>
          <Button label={t('auth.bio.enable')} onPress={enable} />
          <Button variant="text" label={t('auth.bio.skip')} onPress={finish} />
        </>
      }
    >
      <AppText variant="title">{t('auth.bio.title')}</AppText>
      <AppText muted>{t('auth.bio.body')}</AppText>
      {unavailable ? <Banner text={t('auth.bio.unavailable')} /> : null}
    </Screen>
  );
}
