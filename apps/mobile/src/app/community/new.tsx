import { router } from 'expo-router';
import { useState } from 'react';
import { Button } from '@/components/button';
import { Screen } from '@/components/screen';
import { TextField } from '@/components/text-field';
import { t } from '@/i18n';
import { useSession } from '@/state/session';

export default function NewPost() {
  const { state, actions } = useSession();
  const [text, setText] = useState('');
  const submit = () => {
    actions.addPost(text.trim(), state.name || t('comm.anon'));
    router.back();
  };
  return (
    <Screen
      title={t('comm.new.title')}
      footer={
        <Button label={t('comm.new.submit')} disabled={text.trim().length === 0} onPress={submit} />
      }
    >
      <TextField
        label={t('comm.new.label')}
        value={text}
        onChangeText={setText}
        multiline
        numberOfLines={6}
        style={{ minHeight: 140, textAlignVertical: 'top', paddingTop: 12 }}
      />
    </Screen>
  );
}
