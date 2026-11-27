import { router } from 'expo-router';
import { useState } from 'react';
import type { Answer } from '@oremi/shared';
import { AppText } from '@/components/text';
import { Button } from '@/components/button';
import { Choice } from '@/components/choice';
import { Screen } from '@/components/screen';
import { SampleBadge } from '@/components/sample-badge';
import { QUESTIONS } from '@/data/questions';
import { t } from '@/i18n';
import { useSession } from '@/state/session';

const ANSWERS: { id: Answer; label: () => string }[] = [
  { id: 'yes', label: () => t('common.yes') },
  { id: 'no', label: () => t('common.no') },
  { id: 'unsure', label: () => t('decide.dontKnow') },
];

export default function QuickProfile() {
  const { state, actions } = useSession();
  const first = QUESTIONS.findIndex((q) => !state.answers[q.id]);
  const [step, setStep] = useState(first === -1 ? 0 : first);
  const q = QUESTIONS[step];
  const last = step === QUESTIONS.length - 1;
  const next = () => (last ? router.push('/decide/priorities') : setStep(step + 1));
  return (
    <Screen
      title={t('decide.step', { n: step + 1, total: QUESTIONS.length })}
      quickExit
      footer={
        <>
          <Button label={t('common.next')} disabled={!state.answers[q.id]} onPress={next} />
          {step > 0 ? (
            <Button label={t('decide.back')} variant="text" onPress={() => setStep(step - 1)} />
          ) : null}
        </>
      }
    >
      <SampleBadge />
      <AppText variant="title">{t(q.key)}</AppText>
      {ANSWERS.map((a) => (
        <Choice
          key={a.id}
          label={a.label()}
          selected={state.answers[q.id] === a.id}
          onPress={() => actions.setAnswer(q.id, a.id)}
        />
      ))}
    </Screen>
  );
}
