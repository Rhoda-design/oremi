import { AppText } from '@/components/text';
import { Card } from '@/components/card';
import { Screen } from '@/components/screen';
import { SampleBadge } from '@/components/sample-badge';
import { t } from '@/i18n';

export default function Help() {
  return (
    <Screen title={t('help.title')}>
      <SampleBadge />
      <Card>
        <AppText variant="label">{t('help.q1')}</AppText>
        <AppText muted>{t('help.a1')}</AppText>
      </Card>
      <Card>
        <AppText variant="label">{t('help.q2')}</AppText>
        <AppText muted>{t('help.a2')}</AppText>
      </Card>
      <AppText variant="small" muted>
        {t('help.contact')}
      </AppText>
    </Screen>
  );
}
