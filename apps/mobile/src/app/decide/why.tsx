import { router, useLocalSearchParams } from 'expo-router';
import { evaluateMethod, finderRules, getMethod } from '@oremi/shared';
import { AppText } from '@/components/text';
import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Screen } from '@/components/screen';
import { SampleBadge } from '@/components/sample-badge';
import { useGate } from '@/hooks/use-gate';
import { t } from '@/i18n';
import { useSession } from '@/state/session';

export default function Why() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { state } = useSession();
  const gate = useGate();
  const result = evaluateMethod(id, state.answers, finderRules);
  return (
    <Screen title={t('why.title')}>
      <SampleBadge />
      <AppText variant="title">{getMethod(id)?.name ?? id}</AppText>
      <Card>
        <AppText variant="label">{t('why.reasons')}</AppText>
        {result.reasons.length === 0 ? <AppText muted>{t('why.none')}</AppText> : null}
        {result.reasons.map((r, i) => (
          <AppText key={i} muted>
            {r}
          </AppText>
        ))}
      </Card>
      <AppText variant="heading">{t('why.next')}</AppText>
      <Button label={t('why.ask')} onPress={() => gate('/doctor/compose')} />
      <Button
        label={t('why.learn')}
        variant="secondary"
        onPress={() => router.push(`/methods/${id}`)}
      />
      <Button label={t('why.remind')} variant="secondary" onPress={() => gate('/reminders')} />
    </Screen>
  );
}
