import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText } from '@/components/text';
import { Banner } from '@/components/banner';
import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Screen } from '@/components/screen';
import { TextField } from '@/components/text-field';
import { useOnline } from '@/hooks/use-online';
import { t } from '@/i18n';
import type { Message } from '@/state/actions';
import { useSession } from '@/state/session';
import { spacing } from '@/theme/tokens';

function MessageBubble({ m }: { m: Message }) {
  if (m.from === 'auto') return <Banner text={m.text} />;
  const mine = m.from === 'user';
  return (
    <View style={mine ? styles.mine : styles.theirs}>
      <Card strong={mine}>
        <AppText variant="small" muted>
          {mine ? t('doctor.from.user') : t('doctor.from.doctor')}
        </AppText>
        <AppText>{m.text}</AppText>
      </Card>
    </View>
  );
}

export default function Thread() {
  const { thread } = useLocalSearchParams<{ thread: string }>();
  const { state, actions } = useSession();
  const online = useOnline();
  const [text, setText] = useState('');
  const th = state.threads.find((x) => x.id === thread);
  const send = () => {
    actions.addMessage(thread, text.trim());
    setText('');
  };
  const footer = (
    <>
      <TextField label={t('doctor.reply')} value={text} onChangeText={setText} />
      <Button
        label={online ? t('common.send') : t('offline.queued')}
        disabled={!text.trim()}
        onPress={send}
      />
    </>
  );
  return (
    <Screen title={t('doctor.thread')} needsConnection footer={footer}>
      <AppText variant="heading">{th?.topic ?? ''}</AppText>
      {(th?.messages ?? []).map((m) => (
        <MessageBubble key={m.id} m={m} />
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  mine: { alignItems: 'flex-end', paddingLeft: spacing.xl },
  theirs: { alignItems: 'flex-start', paddingRight: spacing.xl },
});
