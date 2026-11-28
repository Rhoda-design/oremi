import { router } from 'expo-router';
import { useState } from 'react';
import { Button } from '@/components/button';
import { Screen } from '@/components/screen';
import { TextField } from '@/components/text-field';
import { t } from '@/i18n';
import { useSession } from '@/state/session';

export default function EditProfile() {
  const { state, actions } = useSession();
  const [name, setName] = useState(state.name);
  const [email, setEmail] = useState(state.email);
  return (
    <Screen
      title={t('editp.title')}
      footer={
        <Button
          label={t('editp.save')}
          onPress={() => {
            actions.patch({ name: name.trim(), email: email.trim() });
            router.back();
          }}
        />
      }
    >
      <TextField label={t('editp.name')} value={name} onChangeText={setName} />
      <TextField
        label={t('editp.email')}
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />
    </Screen>
  );
}
