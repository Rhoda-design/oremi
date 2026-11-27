import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Button } from '@/components/button';
import { AppText } from '@/components/text';
import { Screen } from '@/components/screen';
import { TextField } from '@/components/text-field';
import { mockOtp } from '@/services/otp';
import { t } from '@/i18n';
import { useSession } from '@/state/session';

export default function AuthOtp() {
  const { phone, next } = useLocalSearchParams<{ phone: string; next?: string }>();
  const { actions } = useSession();
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const verify = async () => {
    const res = await mockOtp.verify(phone, code);
    if (!res.ok) return setError(t('auth.otp.error'));
    actions.patch({ signedIn: true, phone });
    router.replace({ pathname: '/auth/biometric', params: { next } });
  };
  return (
    <Screen
      title={t('auth.otp.title')}
      needsConnection
      footer={
        <>
          <Button label={t('auth.otp.verify')} disabled={code.length < 6} onPress={verify} />
          <Button
            variant="text"
            label={t('auth.otp.resend')}
            onPress={() => mockOtp.request(phone)}
          />
        </>
      }
    >
      <AppText variant="title">{t('auth.otp.title')}</AppText>
      <TextField
        label={t('auth.otp.label')}
        value={code}
        onChangeText={setCode}
        keyboardType="number-pad"
        maxLength={6}
        textContentType="oneTimeCode"
        error={error}
      />
    </Screen>
  );
}
