import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { getMethod } from '@oremi/shared';
import { AppText } from '@/components/text';
import { Banner } from '@/components/banner';
import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Screen } from '@/components/screen';
import { TextField } from '@/components/text-field';
import { useGate } from '@/hooks/use-gate';
import { useOnline } from '@/hooks/use-online';
import { mockAsk } from '@/services/ask';
import { t } from '@/i18n';
import { useSession } from '@/state/session';
import type { ChatMessage } from '@/state/actions';
import { spacing } from '@/theme/tokens';

function Bubble({ m }: { m: ChatMessage }) {
  const gate = useGate();
  const mine = m.from === 'user';
  return (
    <View style={mine ? styles.mine : styles.theirs}>
      <Card strong={mine}>
        <AppText>{m.text}</AppText>
        {m.sources.map((id) => (
          <Button
            key={id}
            variant="text"
            label={`${t('oremi.source', { name: getMethod(id)?.name ?? id })}. ${t('oremi.sourceLink')}`}
            onPress={() => router.push(`/oremi-source?id=${id}`)}
          />
        ))}
        {!mine ? (
          <Button
            variant="text"
            label={t('oremi.handoff')}
            onPress={() => gate('/doctor/compose')}
          />
        ) : null}
      </Card>
    </View>
  );
}

export default function OremiChat() {
  const { state, actions } = useSession();
  const online = useOnline();
  const [text, setText] = useState('');
  const send = async () => {
    const q = text.trim();
    if (!q) return;
    setText('');
    actions.addChat({ from: 'user', text: q, sources: [] });
    const reply = await mockAsk.ask(q);
    actions.addChat({
      from: 'oremi',
      text: reply.key ? t(reply.key) : (reply.text ?? ''),
      sources: reply.sources,
    });
    if (reply.kind === 'urgent') router.push('/red-flag');
  };
  return (
    <Screen
      title={t('oremi.title')}
      needsConnection
      footer={
        <>
          <TextField
            label={t('oremi.placeholder')}
            value={text}
            onChangeText={setText}
            editable={online}
          />
          <Button label={t('common.send')} onPress={send} disabled={!online || !text.trim()} />
        </>
      }
    >
      <Banner text={online ? t('oremi.intro') : t('oremi.offline')} />
      {state.chat.map((m) => (
        <Bubble key={m.id} m={m} />
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  mine: { alignItems: 'flex-end', paddingLeft: spacing.xl },
  theirs: { alignItems: 'flex-start', paddingRight: spacing.xl },
});
