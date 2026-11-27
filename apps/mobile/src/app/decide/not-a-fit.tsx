import { AppText } from '@/components/text';
import { Button } from '@/components/button';
import { Screen } from '@/components/screen';
import { useGate } from '@/hooks/use-gate';
import { t } from '@/i18n';

export default function NotAFit() {
  const gate = useGate();
  return (
    <Screen
      pageTitle={t('notfit.title')}
      back
      footer={<Button label={t('why.ask')} onPress={() => gate('/doctor/compose')} />}
    >
      <AppText variant="title">{t('notfit.title')}</AppText>
      <AppText muted>{t('notfit.body')}</AppText>
    </Screen>
  );
}
