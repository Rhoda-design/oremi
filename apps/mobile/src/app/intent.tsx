import { router } from 'expo-router';
import { useState } from 'react';
import { AppText } from '@/components/text';
import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Illustration } from '@/components/illustration';
import { ListItem } from '@/components/list-item';
import { Screen } from '@/components/screen';
import { GOALS } from '@/data/goals';
import { INTENTS } from '@/data/intents';
import { t } from '@/i18n';
import { useSession } from '@/state/session';

function Goals({ pick, setPick }: { pick: number; setPick: (i: number) => void }) {
  return (
    <>
      {GOALS.map((g, i) => (
        <Card key={g.id} strong={pick === i} label={t(g.label)} onPress={() => setPick(i)}>
          <Illustration source={g.image} label={t(g.alt)} ratio={1.5} />
          <AppText variant="heading">{t(g.label)}</AppText>
          <AppText variant="small" muted>
            {t(g.sub)}
          </AppText>
        </Card>
      ))}
    </>
  );
}

export default function IntentScreen() {
  const { actions } = useSession();
  const [pick, setPick] = useState<number>(0);
  const go = () => {
    actions.patch({ intent: GOALS[pick].id });
    router.push(GOALS[pick].href);
  };
  return (
    <Screen
      pageTitle={t('goal.title')}
      quickExit
      back
      footer={
        <>
          <Button label={t('goal.continue')} onPress={go} />
          <Button label={t('goal.skip')} variant="text" onPress={() => router.replace('/home')} />
        </>
      }
    >
      <AppText variant="title">{t('goal.title')}</AppText>
      <AppText muted>{t('goal.sub')}</AppText>
      <Goals pick={pick} setPick={setPick} />
      {INTENTS.filter((i) => i.id !== 'choose').map((i) => (
        <ListItem
          key={i.id}
          title={t(i.label)}
          subtitle={t(i.sub)}
          onPress={() => {
            actions.patch({ intent: i.id });
            router.push(i.href);
          }}
        />
      ))}
    </Screen>
  );
}
