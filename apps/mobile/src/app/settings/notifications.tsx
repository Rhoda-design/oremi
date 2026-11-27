import { AppText } from '@/components/text';
import { Banner } from '@/components/banner';
import { Choice } from '@/components/choice';
import { Screen } from '@/components/screen';
import { t, type Key } from '@/i18n';
import { useSession } from '@/state/session';

const ROWS: { id: 'appLock' | 'neutralIcon' | 'hidePreviews'; key: Key }[] = [
  { id: 'appLock', key: 'discretion.lock' },
  { id: 'neutralIcon', key: 'discretion.icon' },
  { id: 'hidePreviews', key: 'discretion.previews' },
];

export default function Notifications() {
  const { state, actions } = useSession();
  return (
    <Screen title={t('discretion.title')}>
      <Banner text={t('discretion.preview')} />
      {ROWS.map((r) => (
        <Choice
          key={r.id}
          multi
          label={t(r.key)}
          selected={state.discretion[r.id]}
          onPress={() =>
            actions.patch({ discretion: { ...state.discretion, [r.id]: !state.discretion[r.id] } })
          }
        />
      ))}
      <AppText variant="small" muted>
        {t('discretion.later')}
      </AppText>
    </Screen>
  );
}
