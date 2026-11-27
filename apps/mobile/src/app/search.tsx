import { router } from 'expo-router';
import { useState } from 'react';
import { methods } from '@oremi/shared';
import { EmptyState } from '@/components/state-views';
import { ListItem } from '@/components/list-item';
import { Screen } from '@/components/screen';
import { TextField } from '@/components/text-field';
import { t } from '@/i18n';

export default function Search() {
  const [q, setQ] = useState('');
  const hits = methods.filter((m) => m.name.toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <Screen title={t('search.title')}>
      <TextField label={t('search.placeholder')} value={q} onChangeText={setQ} autoFocus />
      {hits.length === 0 ? (
        <EmptyState title={t('empty.search.title')} body={t('empty.search.body')} />
      ) : null}
      {hits.map((m) => (
        <ListItem key={m.id} title={m.name} onPress={() => router.push(`/methods/${m.id}`)} />
      ))}
    </Screen>
  );
}
