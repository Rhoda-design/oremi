import { router } from 'expo-router';
import { useState } from 'react';
import { AppText } from '@/components/text';
import { Banner } from '@/components/banner';
import { Button } from '@/components/button';
import { Choice } from '@/components/choice';
import { Screen } from '@/components/screen';
import { SampleBadge } from '@/components/sample-badge';
import { t, type Key } from '@/i18n';
import { useSession } from '@/state/session';

const ROWS: { id: 'analytics' | 'aiText' | 'marketing'; key: Key }[] = [
  { id: 'analytics', key: 'privacy.analytics' },
  { id: 'aiText', key: 'privacy.aiText' },
  { id: 'marketing', key: 'privacy.marketing' },
];

export default function Privacy() {
  const { state, actions } = useSession();
  const [exported, setExported] = useState(false);
  return (
    <Screen title={t('privacy.title')}>
      <SampleBadge />
      {ROWS.map((r) => (
        <Choice
          key={r.id}
          multi
          label={t(r.key)}
          selected={state.consents[r.id]}
          onPress={() =>
            actions.patch({ consents: { ...state.consents, [r.id]: !state.consents[r.id] } })
          }
        />
      ))}
      <Button variant="secondary" label={t('privacy.export')} onPress={() => setExported(true)} />
      {exported ? <Banner text={t('privacy.exported')} /> : null}
      <Button
        variant="text"
        label={t('profile.delete')}
        onPress={() => router.push('/settings/delete')}
      />
      <AppText variant="small" muted>
        {t('privacy.note')}
      </AppText>
    </Screen>
  );
}
