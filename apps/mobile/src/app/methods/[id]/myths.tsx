import { useLocalSearchParams } from 'expo-router';
import { getMethod } from '@oremi/shared';
import { AppText } from '@/components/text';
import { Card } from '@/components/card';
import { Screen } from '@/components/screen';
import { SampleBadge } from '@/components/sample-badge';
import { t } from '@/i18n';

export default function Myths() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const method = getMethod(id);
  return (
    <Screen title={t('method.myths')}>
      <SampleBadge />
      {(method?.myths ?? []).map((m) => (
        <Card key={m.myth}>
          <AppText variant="label">{t('method.myth')}</AppText>
          <AppText>{m.myth}</AppText>
          <AppText variant="label">{t('method.fact')}</AppText>
          <AppText muted>{m.fact}</AppText>
        </Card>
      ))}
    </Screen>
  );
}
