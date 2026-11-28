import { router } from 'expo-router';
import { AppText } from '@/components/text';
import { Avatar } from '@/components/avatar';
import { Button } from '@/components/button';
import { Choice } from '@/components/choice';
import { ListItem } from '@/components/list-item';
import { Screen } from '@/components/screen';
import type { Key } from '@/i18n';
import { t } from '@/i18n';
import { useSession } from '@/state/session';
import { View } from 'react-native';

const LINKS: { label: Key; href: string }[] = [
  { label: 'profile.edit', href: '/edit-profile' },
  { label: 'profile.faq', href: '/faq' },
  { label: 'profile.notifications', href: '/settings/notifications' },
  { label: 'profile.contact', href: '/contact' },
  { label: 'profile.privacy', href: '/settings/privacy' },
  { label: 'profile.saved', href: '/saved' },
  { label: 'profile.messages', href: '/doctor' },
  { label: 'profile.help', href: '/settings/help' },
  { label: 'profile.terms', href: '/settings/terms' },
  { label: 'profile.delete', href: '/settings/delete' },
];

export default function Profile() {
  const { state, actions } = useSession();
  const name = state.name || t('profile.guest');
  return (
    <Screen pageTitle={t('tabs.profile')} back={false}>
      <View style={{ alignItems: 'center', gap: 8 }}>
        <Avatar name={name} size={72} />
        <AppText variant="title">{t('profile.hello', { name })}</AppText>
        {state.email ? <AppText muted>{state.email}</AppText> : null}
      </View>
      {state.signedIn ? null : (
        <>
          <Button label={t('profile.signup')} onPress={() => router.push('/auth/signup')} />
          <Button
            variant="secondary"
            label={t('profile.signin')}
            onPress={() => router.push('/auth/signin')}
          />
        </>
      )}
      {LINKS.map((l) => (
        <ListItem key={l.label} title={t(l.label)} onPress={() => router.push(l.href as never)} />
      ))}
      {state.signedIn ? (
        <Button variant="secondary" label={t('profile.logout')} onPress={actions.signOut} />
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
