import { AppText } from '@/components/text';
import { Screen } from '@/components/screen';
import { SampleBadge } from '@/components/sample-badge';
import { t } from '@/i18n';

export default function Terms() {
  return (
    <Screen title={t('terms.title')}>
      <SampleBadge />
      <AppText muted>{t('terms.body')}</AppText>
    </Screen>
  );
}
