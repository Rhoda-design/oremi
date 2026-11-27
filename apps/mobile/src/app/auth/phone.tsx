import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { AppText } from '@/components/text';
import { Button } from '@/components/button';
import { Screen } from '@/components/screen';
import { TextField } from '@/components/text-field';
import { DEV_CODE, mockOtp } from '@/services/otp';
import { t } from '@/i18n';

export default function AuthPhone() {
  const { next } = useLocalSearchParams<{ next?: string }>();
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const send = async () => {
    const res = await mockOtp.request(phone);
    if (!res.ok) return setError(t('auth.phone.error'));
    router.push({ pathname: '/auth/otp', params: { phone, next } });
  };
  return (
    <Screen
      title={t('common.needAccount.title')}
      needsConnection
      footer={<Button label={t('auth.phone.send')} disabled={!phone} onPress={send} />}
    >
      <AppText variant="title">{t('auth.phone.title')}</AppText>
      <TextField
        label={t('auth.phone.label')}
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
        textContentType="telephoneNumber"
        error={error}
      />
      <AppText variant="small" muted>
        {t('auth.phone.help')}
      </AppText>
      {__DEV__ ? (
        <AppText variant="small" muted>
          {t('auth.dev', { code: DEV_CODE })}
        </AppText>
      ) : null}
    </Screen>
  );
}
