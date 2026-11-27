import { useLocalSearchParams } from 'expo-router';
import { getMethod } from '@oremi/shared';
import { AppText } from '@/components/text';
import { Card } from '@/components/card';
import { Screen } from '@/components/screen';
import { SampleBadge } from '@/components/sample-badge';
import { t } from '@/i18n';

export default function Source() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const method = getMethod(id);
  return (
    <Screen title={t('source.title')}>
      <SampleBadge />
      <Card>
        <AppText variant="heading">{method?.name ?? id}</AppText>
        <AppText muted>{method?.summary ?? ''}</AppText>
      </Card>
    </Screen>
  );
}
