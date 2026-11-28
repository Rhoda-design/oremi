import { router } from 'expo-router';
import { AppText } from '@/components/text';
import { Card } from '@/components/card';
import { ListItem } from '@/components/list-item';
import { Screen } from '@/components/screen';
import { useGate } from '@/hooks/use-gate';
import { INTENTS } from '@/data/intents';
import { t } from '@/i18n';
import { useSession } from '@/state/session';

export default function Home() {
  const { state, actions } = useSession();
  const gate = useGate();
  return (
    <Screen pageTitle={t('tabs.home')} back={false} quickExit>
      <AppText variant="title">
        {state.name ? t('home.greeting', { name: state.name }) : t('home.title')}
      </AppText>
      <AppText muted>{t('home.sub')}</AppText>
      {INTENTS.map((i) => (
        <Card
          key={i.id}
          strong={i.id === 'ec'}
          label={t(i.label)}
          onPress={() => {
            actions.patch({ intent: i.id });
            router.push(i.href);
          }}
        >
          <AppText variant="heading">{t(i.label)}</AppText>
          {i.id === 'ec' ? (
            <AppText variant="small" muted>
              {t('home.ecSub')}
            </AppText>
          ) : null}
        </Card>
      ))}
      <ListItem title={t('home.libraryCta')} onPress={() => router.push('/learn')} />
      {Object.keys(state.answers).length > 0 ? (
        <ListItem title={t('home.resume')} onPress={() => router.push('/decide/results')} />
      ) : null}
      <ListItem title={t('home.doctorCta')} onPress={() => gate('/doctor/compose')} />
      <Card label={t('comingSoon.title')} onPress={() => router.push('/coming-soon')}>
        <AppText variant="label">{t('comingSoon.title')}</AppText>
      </Card>
    </Screen>
  );
}
