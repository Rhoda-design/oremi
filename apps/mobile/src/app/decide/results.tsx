import { router } from 'expo-router';
import { evaluateAll, finderRules, getMethod, methods, type MethodResult } from '@oremi/shared';
import { AppText } from '@/components/text';
import { Banner } from '@/components/banner';
import { Button } from '@/components/button';
import { ListItem } from '@/components/list-item';
import { Screen } from '@/components/screen';
import { SampleBadge } from '@/components/sample-badge';
import { useGate } from '@/hooks/use-gate';
import { t, type Key } from '@/i18n';
import { useSession } from '@/state/session';

function Group({ title, items }: { title: string; items: MethodResult[] }) {
  return (
    <>
      <AppText variant="heading">{title}</AppText>
      {items.length === 0 ? <AppText muted>{t('results.none')}</AppText> : null}
      {items.map((r) => (
        <ListItem
          key={r.method}
          title={getMethod(r.method)?.name ?? r.method}
          subtitle={r.reasons[0]}
          onPress={() => router.push(`/decide/why?id=${r.method}`)}
        />
      ))}
    </>
  );
}

export default function Results() {
  const { state } = useSession();
  const gate = useGate();
  const groups = evaluateAll(
    methods.map((m) => m.id),
    state.answers,
    finderRules,
  );
  const heading: Record<'good' | 'discuss' | 'notFit', Key> = {
    good: 'results.good',
    discuss: 'results.discuss',
    notFit: 'results.notFit',
  };
  return (
    <Screen
      title={t('results.title')}
      footer={
        <>
          <Button label={t('results.save')} onPress={() => gate('/decide/save')} />
          <Button
            label={t('results.summary')}
            variant="secondary"
            onPress={() => router.push('/decide/summary')}
          />
        </>
      }
    >
      <SampleBadge />
      {groups.good.length === 0 ? <Banner text={t('results.noGood')} /> : null}
      <Group title={t(heading.good)} items={groups.good} />
      <Group title={t(heading.discuss)} items={groups.discuss} />
      <Group title={t(heading.notFit)} items={groups.notFit} />
    </Screen>
  );
}
