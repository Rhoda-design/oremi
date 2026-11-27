import { router } from 'expo-router';
import { AppText } from '@/components/text';
import { ListItem } from '@/components/list-item';
import { Screen } from '@/components/screen';
import { SampleBadge } from '@/components/sample-badge';
import { methods } from '@oremi/shared';
import { t } from '@/i18n';

export default function Learn() {
  return (
    <Screen pageTitle={t('tabs.learn')} back={false}>
      <AppText variant="title">{t('learn.title')}</AppText>
      <SampleBadge />
      <ListItem title={t('learn.search')} onPress={() => router.push('/search')} />
      <ListItem title={t('learn.ec')} onPress={() => router.push('/ec-guide')} />
      <ListItem title={t('learn.compare')} onPress={() => router.push('/compare')} />
      <ListItem title={t('learn.saved')} onPress={() => router.push('/saved')} />
      <AppText variant="heading">{t('learn.all')}</AppText>
      {methods.map((m) => (
        <ListItem key={m.id} title={m.name} onPress={() => router.push(`/methods/${m.id}`)} />
      ))}
    </Screen>
  );
}
