import { router } from 'expo-router';
import { getMethod } from '@oremi/shared';
import { EmptyState } from '@/components/state-views';
import { ListItem } from '@/components/list-item';
import { Screen } from '@/components/screen';
import { t } from '@/i18n';
import { useSession } from '@/state/session';

export default function Saved() {
  const { state } = useSession();
  return (
    <Screen title={t('saved.title')}>
      {state.saved.length === 0 ? (
        <EmptyState
          title={t('empty.saved.title')}
          body={t('empty.saved.body')}
          actionLabel={t('learn.all')}
          onAction={() => router.push('/learn')}
        />
      ) : null}
      {state.saved.map((id) => (
        <ListItem
          key={id}
          title={getMethod(id)?.name ?? id}
          onPress={() => router.push(`/methods/${id}`)}
        />
      ))}
    </Screen>
  );
}
