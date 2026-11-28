import { router } from 'expo-router';
import { t } from '@/i18n';
import { Button } from './button';

export function SocialButtons() {
  return (
    <>
      <Button
        variant="secondary"
        label={t('signup.google')}
        onPress={() => router.push('/coming-soon')}
      />
      <Button
        variant="secondary"
        label={t('signup.apple')}
        onPress={() => router.push('/coming-soon')}
      />
    </>
  );
}
