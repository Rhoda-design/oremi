import { router } from 'expo-router';
import { useState } from 'react';
import { AppText } from '@/components/text';
import { Button } from '@/components/button';
import { Screen } from '@/components/screen';
import { TextField } from '@/components/text-field';
import { t } from '@/i18n';
import { useSession } from '@/state/session';

export default function NameScreen() {
  const { state, actions } = useSession();
  const [name, setName] = useState(state.name);
  const next = (value: string) => {
    actions.patch({ name: value.trim() });
    router.push('/intent');
  };
  return (
    <Screen
      pageTitle={t('name.title')}
      quickExit
      back
      footer={
        <>
          <Button
            label={t('name.next')}
            disabled={name.trim().length === 0}
            onPress={() => next(name)}
          />
          <Button variant="text" label={t('name.skip')} onPress={() => next('')} />
        </>
      }
    >
      <AppText variant="title">{t('name.title')}</AppText>
      <AppText muted>{t('name.body')}</AppText>
      <TextField
        label={t('name.label')}
        value={name}
        onChangeText={setName}
        maxLength={30}
        autoCapitalize="words"
        autoComplete="off"
        textContentType="none"
        placeholder={t('name.placeholder')}
        returnKeyType="done"
        onSubmitEditing={() => name.trim() && next(name)}
      />
    </Screen>
  );
}
