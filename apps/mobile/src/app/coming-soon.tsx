import { AppText } from '@/components/text';
import { Button } from '@/components/button';
import { Screen } from '@/components/screen';
import { t } from '@/i18n';
import { useSession } from '@/state/session';

export default function ComingSoon() {
  const { state, actions } = useSession();
  return (
    <Screen
      title={t('comingSoon.title')}
      footer={
        <Button
          label={state.waitlist ? t('comingSoon.joined') : t('comingSoon.join')}
          disabled={state.waitlist}
          onPress={() => actions.patch({ waitlist: true })}
        />
      }
    >
      <AppText variant="title">{t('comingSoon.title')}</AppText>
      <AppText muted>{t('comingSoon.body')}</AppText>
    </Screen>
  );
}
