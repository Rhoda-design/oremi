import { router } from 'expo-router';
import { AppText } from '@/components/text';
import { Button } from '@/components/button';
import { Choice } from '@/components/choice';
import { ListItem } from '@/components/list-item';
import { Screen } from '@/components/screen';
import { t } from '@/i18n';
import { useSession } from '@/state/session';

export default function Profile() {
  const { state, actions } = useSession();
  return (
    <Screen pageTitle={t('tabs.profile')} back={false}>
      <AppText variant="title">{t('profile.title')}</AppText>
      {state.signedIn ? (
        <AppText muted>{t('profile.signedIn', { phone: state.phone })}</AppText>
      ) : (
        <Button label={t('profile.signin')} onPress={() => router.push('/auth/phone')} />
      )}
      <ListItem title={t('profile.privacy')} onPress={() => router.push('/settings/privacy')} />
      <ListItem
        title={t('profile.notifications')}
        onPress={() => router.push('/settings/notifications')}
      />
      <ListItem title={t('profile.saved')} onPress={() => router.push('/saved')} />
      <ListItem title={t('profile.messages')} onPress={() => router.push('/doctor')} />
      <ListItem title={t('profile.help')} onPress={() => router.push('/settings/help')} />
      <ListItem title={t('profile.terms')} onPress={() => router.push('/settings/terms')} />
      <ListItem title={t('profile.delete')} onPress={() => router.push('/settings/delete')} />
      {state.signedIn ? (
        <Button variant="secondary" label={t('profile.signout')} onPress={actions.signOut} />
      ) : null}
      <Choice
        multi
        label={t('profile.devOffline')}
        selected={state.devOffline}
        onPress={() => actions.patch({ devOffline: !state.devOffline })}
      />
      <ListItem title={t('profile.offlineDemo')} onPress={() => router.push('/offline')} />
    </Screen>
  );
}
