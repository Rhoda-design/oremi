import { router } from 'expo-router';
import { useState } from 'react';
import { methods } from '@oremi/shared';
import { AppText } from '@/components/text';
import { Button } from '@/components/button';
import { Choice } from '@/components/choice';
import { Screen } from '@/components/screen';
import { t } from '@/i18n';

export default function CheckinStart() {
  const [method, setMethod] = useState('');
  return (
    <Screen
      title={t('checkin.title')}
      quickExit
      footer={
        <Button
          label={t('common.next')}
          disabled={!method}
          onPress={() => router.push({ pathname: '/checkin/symptoms', params: { method } })}
        />
      }
    >
      <AppText variant="title">{t('checkin.method')}</AppText>
      {methods.map((m) => (
        <Choice
          key={m.id}
          label={m.name}
          selected={method === m.id}
          onPress={() => setMethod(m.id)}
        />
      ))}
    </Screen>
  );
}
