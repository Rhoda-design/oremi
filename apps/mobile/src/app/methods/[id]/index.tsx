import { router, useLocalSearchParams } from 'expo-router';
import { getMethod, type Method } from '@oremi/shared';
import { AppText } from '@/components/text';
import { Button } from '@/components/button';
import { Accordion } from '@/components/accordion';
import { FeedbackPrompt } from '@/components/feedback-prompt';
import { ListItem } from '@/components/list-item';
import { Screen } from '@/components/screen';
import { SampleBadge } from '@/components/sample-badge';
import { useGate } from '@/hooks/use-gate';
import { TIER_KEY } from '@/data/tiers';
import { t } from '@/i18n';
import { useSession } from '@/state/session';

function Actions({ method }: { method: Method }) {
  const { state, actions } = useSession();
  const gate = useGate();
  const saved = state.saved.includes(method.id);
  const comparing = state.compare.includes(method.id);
  return (
    <>
      <Button
        label={saved ? t('method.saved') : t('method.save')}
        variant={saved ? 'secondary' : 'primary'}
        onPress={() =>
          state.signedIn ? actions.toggleSaved(method.id) : gate(`/methods/${method.id}`)
        }
      />
      <Button
        label={comparing ? t('method.comparing') : t('method.compare')}
        variant="secondary"
        onPress={() => actions.toggleCompare(method.id)}
      />
      <Button label={t('method.ask')} variant="text" onPress={() => gate('/doctor/compose')} />
    </>
  );
}

export default function MethodDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const method = getMethod(id);
  if (!method)
    return (
      <Screen title={t('learn.title')}>
        <AppText>{t('method.notFound')}</AppText>
      </Screen>
    );
  return (
    <Screen title={method.name}>
      <SampleBadge />
      <AppText>{method.summary}</AppText>
      <Accordion title={t('method.how.fixed')} startOpen>
        <AppText muted>{method.howToGet}</AppText>
        <AppText variant="small">{t(TIER_KEY[method.tier])}</AppText>
      </Accordion>
      <Accordion title={t('method.how.works')}>
        <AppText muted>{method.effectiveness}</AppText>
      </Accordion>
      <Accordion title={t('method.people')}>
        <AppText muted>{t('method.placeholder')}</AppText>
      </Accordion>
      <Accordion title={t('method.not')}>
        <AppText muted>{method.suits}</AppText>
      </Accordion>
      <Accordion title={t('method.side')}>
        <AppText muted>{method.sideEffects.join(' ')}</AppText>
      </Accordion>
      <ListItem title={t('method.myths')} onPress={() => router.push(`/methods/${id}/myths`)} />
      <ListItem
        title={t('method.timeline')}
        onPress={() => router.push(`/methods/${id}/timeline`)}
      />
      <Actions method={method} />
      <FeedbackPrompt />
    </Screen>
  );
}
