import { router } from 'expo-router';
import { AppText } from '@/components/text';
import { Button } from '@/components/button';
import { Screen } from '@/components/screen';
import { t } from '@/i18n';
import { useSession } from '@/state/session';

export default function Age() {
  const { actions } = useSession();
  const yes = () => {
    actions.patch({ ageOk: true });
    router.push('/intent');
  };
  return (
    <Screen
      pageTitle={t('age.title')}
      back
      footer={
        <>
          <Button label={t('age.yes')} onPress={yes} />
          <Button
            label={t('age.no')}
            variant="secondary"
            onPress={() => router.replace('/under-18')}
          />
        </>
      }
    >
      <AppText variant="title">{t('age.title')}</AppText>
      <AppText muted>{t('age.body')}</AppText>
    </Screen>
  );
}
