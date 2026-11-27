import { router } from 'expo-router';
import { AppText } from '@/components/text';
import { Button } from '@/components/button';
import { Choice } from '@/components/choice';
import { Screen } from '@/components/screen';
import { PRIORITIES } from '@/data/questions';
import { t } from '@/i18n';
import { useSession } from '@/state/session';

export default function Priorities() {
  const { state, actions } = useSession();
  return (
    <Screen
      pageTitle={t('priorities.title')}
      back
      footer={
        <Button label={t('common.continue')} onPress={() => router.push('/decide/results')} />
      }
    >
      <AppText variant="title">{t('priorities.title')}</AppText>
      <AppText muted>{t('priorities.hint')}</AppText>
      {PRIORITIES.map((p) => (
        <Choice
          key={p.id}
          multi
          label={t(p.key)}
          selected={state.priorities.includes(p.id)}
          onPress={() => actions.togglePriority(p.id)}
        />
      ))}
    </Screen>
  );
}
