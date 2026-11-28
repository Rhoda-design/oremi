import { router } from 'expo-router';
import { faq } from '@oremi/shared';
import { AppText } from '@/components/text';
import { Avatar } from '@/components/avatar';
import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { ListItem } from '@/components/list-item';
import { Screen } from '@/components/screen';
import { useGate } from '@/hooks/use-gate';
import { t } from '@/i18n';
import { useSession } from '@/state/session';
import { View } from 'react-native';

function Tiles() {
  return (
    <View style={{ flexDirection: 'row', gap: 12 }}>
      <View style={{ flex: 1 }}>
        <Card label={t('home.tile.bc')} onPress={() => router.push('/birth-control')}>
          <AppText variant="heading">{t('home.tile.bc')}</AppText>
        </Card>
      </View>
      <View style={{ flex: 1 }}>
        <Card label={t('home.tile.cal')} onPress={() => router.push('/calendar')}>
          <AppText variant="heading">{t('home.tile.cal')}</AppText>
        </Card>
      </View>
    </View>
  );
}

function Header({ name }: { name: string }) {
  const gate = useGate();
  return (
    <>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <Avatar name={name} />
        <AppText variant="heading">{t('home.hello', { name })}</AppText>
      </View>
      <View style={{ flexDirection: 'row', gap: 12 }}>
        <View style={{ flex: 1 }}>
          <Button variant="secondary" label={t('home.doctors')} onPress={() => gate('/doctor')} />
        </View>
        <View style={{ flex: 1 }}>
          <Button
            variant="secondary"
            label={t('home.reminders')}
            onPress={() => router.push('/reminders')}
          />
        </View>
      </View>
      <ListItem title={t('home.search')} onPress={() => router.push('/search')} />
    </>
  );
}

function Tips() {
  const gate = useGate();
  return (
    <>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <AppText variant="heading">{t('home.tips')}</AppText>
        <Button variant="text" label={t('home.seeAll')} onPress={() => router.push('/faq')} />
      </View>
      {faq.slice(0, 3).map((f) => (
        <ListItem key={f.id} title={f.q} onPress={() => router.push('/faq')} />
      ))}
      <Card>
        <AppText variant="heading">{t('home.notAlone')}</AppText>
        <AppText muted>{t('home.notAlone.body')}</AppText>
        <Button label={t('home.notAlone.cta')} onPress={() => gate('/doctor/compose')} />
      </Card>
    </>
  );
}

export default function Home() {
  const { state } = useSession();
  const name = state.name || t('profile.guest');
  return (
    <Screen pageTitle={t('tabs.home')} back={false} quickExit fab>
      <Header name={name} />
      <Tiles />
      <Card strong label={t('intent.ec')} onPress={() => router.push('/ec-guide')}>
        <AppText variant="heading">{t('intent.ec')}</AppText>
        <AppText variant="small" muted>
          {t('home.ecSub')}
        </AppText>
      </Card>
      <ListItem title={t('intent.problem')} onPress={() => router.push('/checkin')} />
      <Tips />
    </Screen>
  );
}
