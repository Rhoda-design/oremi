import { router } from 'expo-router';
import { AppText } from '@/components/text';
import { Button } from '@/components/button';
import { Screen } from '@/components/screen';
import { useGate } from '@/hooks/use-gate';
import { t } from '@/i18n';

// Fixed text, no AI, works offline. Wording is a sample until Dr George signs it off.
export default function RedFlag() {
  const gate = useGate();
  return (
    <Screen
      pageTitle={t('redflag.title')}
      inverse
      back={false}
      footer={
        <>
          <Button inverse label={t('redflag.ok')} onPress={() => router.replace('/home')} />
          <Button
            inverse
            variant="secondary"
            label={t('redflag.doctor')}
            onPress={() => gate('/doctor/compose')}
          />
        </>
      }
    >
      <AppText variant="title" inverse>
        {t('redflag.title')}
      </AppText>
      <AppText inverse>{t('redflag.body')}</AppText>
      <AppText variant="small" inverse>
        {t('redflag.note')}
      </AppText>
    </Screen>
  );
}
