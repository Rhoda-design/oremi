import { getMethod, methods, type Method } from '@oremi/shared';
import { AppText } from '@/components/text';
import { Banner } from '@/components/banner';
import { Card } from '@/components/card';
import { Choice } from '@/components/choice';
import { Screen } from '@/components/screen';
import { SampleBadge } from '@/components/sample-badge';
import { TIER_KEY } from '@/data/tiers';
import { t } from '@/i18n';
import { useSession } from '@/state/session';

function Column({ m }: { m: Method }) {
  return (
    <Card>
      <AppText variant="heading">{m.name}</AppText>
      <AppText variant="label">{t('compare.tier')}</AppText>
      <AppText muted>{t(TIER_KEY[m.tier])}</AppText>
      <AppText variant="label">{t('method.effectiveness')}</AppText>
      <AppText muted>{m.effectiveness}</AppText>
      <AppText variant="label">{t('method.sideEffects')}</AppText>
      <AppText muted>{m.sideEffects.join(' ')}</AppText>
    </Card>
  );
}

export default function Compare() {
  const { state, actions } = useSession();
  const picked = state.compare.map((id) => getMethod(id)).filter((m): m is Method => !!m);
  return (
    <Screen title={t('compare.title')}>
      <SampleBadge />
      {picked.length < 2 ? (
        <Banner text={t('compare.need')} />
      ) : (
        picked.map((m) => <Column key={m.id} m={m} />)
      )}
      {methods.map((m) => (
        <Choice
          key={m.id}
          multi
          label={m.name}
          selected={state.compare.includes(m.id)}
          onPress={() => actions.toggleCompare(m.id)}
        />
      ))}
    </Screen>
  );
}
