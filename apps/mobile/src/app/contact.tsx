import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';
import { AppText } from '@/components/text';
import { Button } from '@/components/button';
import { Chip } from '@/components/chip';
import { Screen } from '@/components/screen';
import { TextField } from '@/components/text-field';
import type { Key } from '@/i18n';
import { t } from '@/i18n';
import { useSession } from '@/state/session';

const REASONS: Key[] = [
  'contact.reason.question',
  'contact.reason.problem',
  'contact.reason.feedback',
  'contact.reason.other',
];

function Done() {
  return (
    <Screen
      title={t('contact.title')}
      footer={<Button label={t('contact.done.back')} onPress={() => router.replace('/home')} />}
    >
      <AppText variant="title">{t('contact.done.title')}</AppText>
      <AppText muted>{t('contact.done.body')}</AppText>
    </Screen>
  );
}

export default function Contact() {
  const { state } = useSession();
  const [reason, setReason] = useState<Key>(REASONS[0]);
  const [email, setEmail] = useState(state.email);
  const [name, setName] = useState(state.name);
  const [note, setNote] = useState('');
  const [done, setDone] = useState(false);
  if (done) return <Done />;
  const ok = email.includes('@') && note.trim().length > 0;
  return (
    <Screen
      title={t('contact.title')}
      footer={<Button label={t('contact.submit')} disabled={!ok} onPress={() => setDone(true)} />}
    >
      <AppText muted>{t('contact.body')}</AppText>
      <AppText variant="label">{t('contact.reason')}</AppText>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {REASONS.map((r) => (
          <Chip key={r} label={t(r)} selected={reason === r} onPress={() => setReason(r)} />
        ))}
      </View>
      <TextField
        label={t('contact.email')}
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />
      <TextField label={t('contact.name')} value={name} onChangeText={setName} />
      <TextField
        label={t('contact.note')}
        value={note}
        onChangeText={setNote}
        multiline
        numberOfLines={4}
        style={{ minHeight: 110, textAlignVertical: 'top', paddingTop: 12 }}
      />
    </Screen>
  );
}
