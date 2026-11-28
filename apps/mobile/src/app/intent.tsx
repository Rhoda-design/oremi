import { router } from 'expo-router';
import { AppText } from '@/components/text';
import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Screen } from '@/components/screen';
import { INTENTS } from '@/data/intents';
import { t } from '@/i18n';
import { useSession } from '@/state/session';

export default function IntentScreen() {
  const { actions } = useSession();
  return (
    <Screen
      pageTitle={t('intent.title')}
      quickExit
      back
      footer={
        <Button label={t('intent.skip')} variant="text" onPress={() => router.replace('/home')} />
      }
    >
      <AppText variant="title">{t('intent.title')}</AppText>
      {INTENTS.map((i) => (
        <Card
          key={i.id}
          label={t(i.label)}
          onPress={() => {
            actions.patch({ intent: i.id });
            router.push(i.href);
          }}
        >
          <AppText variant="heading">{t(i.label)}</AppText>
          <AppText variant="small" muted>
            {t(i.sub)}
          </AppText>
        </Card>
      ))}
    </Screen>
  );
}
