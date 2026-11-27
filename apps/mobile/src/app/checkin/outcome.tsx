import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { assess, checkinOutcome, redFlags } from '@oremi/shared';
import { AppText } from '@/components/text';
import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { FeedbackPrompt } from '@/components/feedback-prompt';
import { Screen } from '@/components/screen';
import { SampleBadge } from '@/components/sample-badge';
import { useGate } from '@/hooks/use-gate';
import { t, type Key } from '@/i18n';

const TITLE: Record<'normal' | 'watch' | 'soon', Key> = {
  normal: 'outcome.normal',
  watch: 'outcome.watch',
  soon: 'outcome.soon',
};

export default function Outcome() {
  const { symptoms, severity } = useLocalSearchParams<{ symptoms: string; severity: string }>();
  const gate = useGate();
  const level = assess({ symptoms: (symptoms ?? '').split(',') }, redFlags).level;
  const outcome = checkinOutcome(level, severity ?? 'mild');
  if (outcome === 'urgent') return <Redirect href="/red-flag" />;
  return (
    <Screen
      title={t('outcome.title')}
      footer={
        <>
          <Button label={t('outcome.ask')} onPress={() => gate('/doctor/compose')} />
          <Button
            label={t('outcome.remind')}
            variant="secondary"
            onPress={() => gate('/reminders')}
          />
          <Button label={t('common.done')} variant="text" onPress={() => router.replace('/care')} />
        </>
      }
    >
      <SampleBadge />
      <Card strong>
        <AppText variant="heading">{t(TITLE[outcome])}</AppText>
        <AppText muted>{t('outcome.body')}</AppText>
      </Card>
      <FeedbackPrompt />
    </Screen>
  );
}
