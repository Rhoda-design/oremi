import { Redirect, router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { assess, doctorHours, isDoctorOnline, redFlags } from '@oremi/shared';
import { Banner } from '@/components/banner';
import { Button } from '@/components/button';
import { Chip } from '@/components/chip';
import { AppText } from '@/components/text';
import { Screen } from '@/components/screen';
import { TextField } from '@/components/text-field';
import { TOPICS } from '@/data/questions';
import { useOnline } from '@/hooks/use-online';
import { t, type Key } from '@/i18n';
import { useSession } from '@/state/session';
import { spacing } from '@/theme/tokens';

function TopicPicker({ value, onChange }: { value: Key; onChange: (k: Key) => void }) {
  return (
    <View style={styles.topics}>
      <AppText variant="label">{t('doctor.topic')}</AppText>
      {TOPICS.map((o) => (
        <Chip
          key={o.id}
          label={t(o.key)}
          selected={value === o.key}
          onPress={() => onChange(o.key)}
        />
      ))}
    </View>
  );
}

function useSend(topic: Key, text: string) {
  const { actions } = useSession();
  return () => {
    const urgent = assess({ text }, redFlags).level === 'urgent';
    const away = !isDoctorOnline(new Date(), doctorHours);
    const id = actions.addThread(t(topic), text.trim(), away ? t('doctor.auto') : undefined);
    if (urgent) router.push('/red-flag');
    else router.replace(`/doctor/${id}`);
  };
}

export default function Compose() {
  const { state } = useSession();
  const online = useOnline();
  const [topic, setTopic] = useState<Key>(TOPICS[0].key);
  const [text, setText] = useState('');
  const send = useSend(topic, text);
  if (!state.signedIn) {
    return <Redirect href={{ pathname: '/auth/phone', params: { next: '/doctor/compose' } }} />;
  }
  const label = online ? t('common.send') : t('offline.queued');
  return (
    <Screen
      title={t('doctor.compose')}
      needsConnection
      footer={<Button label={label} disabled={!text.trim()} onPress={send} />}
    >
      <Banner text={t('common.notEmergency')} />
      <TopicPicker value={topic} onChange={setTopic} />
      <TextField
        label={t('doctor.message')}
        value={text}
        onChangeText={setText}
        multiline
        style={styles.box}
      />
      <AppText variant="small" muted>
        {t('doctor.expect')}
      </AppText>
    </Screen>
  );
}

const styles = StyleSheet.create({
  topics: { gap: spacing.sm },
  box: { minHeight: spacing.xxl * 3, textAlignVertical: 'top' },
});
