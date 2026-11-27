import { useLocalSearchParams } from 'expo-router';
import { getMethod } from '@oremi/shared';
import { AppText } from '@/components/text';
import { Card } from '@/components/card';
import { Screen } from '@/components/screen';
import { SampleBadge } from '@/components/sample-badge';
import { t } from '@/i18n';

export default function Timeline() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const tl = getMethod(id)?.timeline;
  const rows = [
    { label: t('method.month1'), body: tl?.m1 ?? '' },
    { label: t('method.month3'), body: tl?.m3 ?? '' },
    { label: t('method.month6'), body: tl?.m6 ?? '' },
  ];
  return (
    <Screen title={t('method.timeline')}>
      <SampleBadge />
      {rows.map((r) => (
        <Card key={r.label}>
          <AppText variant="label">{r.label}</AppText>
          <AppText muted>{r.body}</AppText>
        </Card>
      ))}
    </Screen>
  );
}
