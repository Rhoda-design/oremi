import { router } from 'expo-router';
import { AppText } from '@/components/text';
import { ListItem } from '@/components/list-item';
import { MethodList } from '@/components/method-list';
import { Screen } from '@/components/screen';
import { SampleBadge } from '@/components/sample-badge';
import { t } from '@/i18n';

export default function Learn() {
  return (
    <Screen pageTitle={t('tabs.learn')} back={false} fab>
      <AppText variant="title">{t('methods.title')}</AppText>
      <SampleBadge />
      <MethodList />
      <ListItem title={t('learn.search')} onPress={() => router.push('/search')} />
      <ListItem title={t('learn.ec')} onPress={() => router.push('/ec-guide')} />
      <ListItem title={t('learn.compare')} onPress={() => router.push('/compare')} />
      <ListItem title={t('learn.saved')} onPress={() => router.push('/saved')} />
    </Screen>
  );
}
