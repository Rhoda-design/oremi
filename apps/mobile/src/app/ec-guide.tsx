import { router } from 'expo-router';
import { ecGuide } from '@oremi/shared';
import { AppText } from '@/components/text';
import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { FeedbackPrompt } from '@/components/feedback-prompt';
import { Screen } from '@/components/screen';
import { SampleBadge } from '@/components/sample-badge';
import { useGate } from '@/hooks/use-gate';
import { t } from '@/i18n';

export default function EcGuide() {
  const gate = useGate();
  return (
    <Screen
      title={t('ec.title')}
      quickExit
      footer={
        <>
          <Button label={t('ec.ask')} onPress={() => gate('/doctor/compose')} />
          <Button
            label={t('ec.methods')}
            variant="secondary"
            onPress={() => router.push('/learn')}
          />
        </>
      }
    >
      <SampleBadge />
      {ecGuide.map((s) => (
        <Card key={s.id}>
          <AppText variant="heading">{s.title}</AppText>
          <AppText muted>{s.body}</AppText>
        </Card>
      ))}
      <FeedbackPrompt />
    </Screen>
  );
}
