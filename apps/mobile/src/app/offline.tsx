import { router } from 'expo-router';
import { AppText } from '@/components/text';
import { Banner } from '@/components/banner';
import { ListItem } from '@/components/list-item';
import { Screen } from '@/components/screen';
import { t } from '@/i18n';

export default function OfflineScreen() {
  return (
    <Screen title={t('offline.title')}>
      <Banner tone="warn" text={t('offline.banner')} />
      <AppText muted>{t('offline.body')}</AppText>
      <ListItem title={t('offline.ec')} onPress={() => router.push('/ec-guide')} />
      <ListItem title={t('offline.library')} onPress={() => router.push('/learn')} />
    </Screen>
  );
}
