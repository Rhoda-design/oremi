import { router } from 'expo-router';
import { useState } from 'react';
import { AppText } from '@/components/text';
import { Button } from '@/components/button';
import { Choice } from '@/components/choice';
import { Screen } from '@/components/screen';
import { TextField } from '@/components/text-field';
import { t } from '@/i18n';
import { useSession } from '@/state/session';

export default function AuthEmail() {
  const { state, actions } = useSession();
  const [email, setEmail] = useState(state.email);
  const [marketing, setMarketing] = useState(false);
  const save = () => {
    actions.patch({ email, consents: { ...state.consents, marketing } });
    router.back();
  };
  return (
    <Screen
      title={t('auth.email.title')}
      footer={
        <>
          <Button label={t('auth.email.save')} disabled={!email.includes('@')} onPress={save} />
          <Button variant="text" label={t('auth.email.skip')} onPress={() => router.back()} />
        </>
      }
    >
      <AppText muted>{t('auth.email.body')}</AppText>
      <TextField
        label={t('auth.email.label')}
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <Choice
        multi
        label={t('auth.email.marketing')}
        selected={marketing}
        onPress={() => setMarketing(!marketing)}
      />
    </Screen>
  );
}
