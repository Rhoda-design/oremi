import { router } from 'expo-router';
import { evaluateAll, finderRules, getMethod, methods } from '@oremi/shared';
import { AppText } from '@/components/text';
import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { FeedbackPrompt } from '@/components/feedback-prompt';
import { ListItem } from '@/components/list-item';
import { Screen } from '@/components/screen';
import { SampleBadge } from '@/components/sample-badge';
import { useGate } from '@/hooks/use-gate';
import { t } from '@/i18n';
import { useSession } from '@/state/session';

function Footer({ noGoodOptions }: { noGoodOptions: boolean }) {
  const gate = useGate();
  return (
    <>
      <Button label={t('why.ask')} onPress={() => gate('/doctor/compose')} />
      {noGoodOptions ? (
        <Button
          label={t('notfit.title')}
          variant="secondary"
          onPress={() => router.push('/decide/not-a-fit')}
        />
      ) : null}
    </>
  );
}

export default function Summary() {
  const { state } = useSession();
  const ids = methods.map((m) => m.id);
  const g = evaluateAll(ids, state.answers, finderRules);
  const counts = { good: g.good.length, discuss: g.discuss.length, notFit: g.notFit.length };
  return (
    <Screen title={t('summary.title')} footer={<Footer noGoodOptions={g.good.length === 0} />}>
      <SampleBadge />
      <Card strong>
        <AppText>{t('summary.counts', counts)}</AppText>
      </Card>
      {g.good.map((r) => (
        <ListItem
          key={r.method}
          title={getMethod(r.method)?.name ?? r.method}
          onPress={() => router.push(`/decide/why?id=${r.method}`)}
        />
      ))}
      <FeedbackPrompt />
    </Screen>
  );
}
