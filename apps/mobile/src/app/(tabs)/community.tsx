import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';
import { AppText } from '@/components/text';
import { Button } from '@/components/button';
import { Chip } from '@/components/chip';
import { PostCard } from '@/components/post-card';
import { SampleBadge } from '@/components/sample-badge';
import { Screen } from '@/components/screen';
import { t } from '@/i18n';
import { useSession } from '@/state/session';

export default function Community() {
  const { state, actions } = useSession();
  const [tab, setTab] = useState<'feed' | 'about'>('feed');
  return (
    <Screen pageTitle={t('tabs.community')} back={false} fab>
      <AppText variant="title">{t('comm.title')}</AppText>
      <View style={{ flexDirection: 'row', gap: 8 }}>
        <Chip label={t('comm.feed')} selected={tab === 'feed'} onPress={() => setTab('feed')} />
        <Chip label={t('comm.about')} selected={tab === 'about'} onPress={() => setTab('about')} />
      </View>
      <Button
        variant={state.joined ? 'secondary' : 'primary'}
        label={state.joined ? t('comm.joined') : t('comm.join')}
        onPress={actions.toggleJoin}
      />
      {tab === 'about' ? (
        <>
          <AppText variant="heading">{t('comm.about.title')}</AppText>
          <AppText muted>{t('comm.about.body')}</AppText>
        </>
      ) : (
        <>
          <SampleBadge />
          <AppText variant="small" muted>
            {t('comm.notice')}
          </AppText>
          <Button
            label={t('comm.new')}
            variant="secondary"
            onPress={() => router.push('/community/new')}
          />
          {state.posts.map((p) => (
            <PostCard key={p.id} post={p} />
          ))}
        </>
      )}
    </Screen>
  );
}
