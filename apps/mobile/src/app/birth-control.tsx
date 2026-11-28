import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';
import { AppText } from '@/components/text';
import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Chip } from '@/components/chip';
import { MethodList } from '@/components/method-list';
import { Screen } from '@/components/screen';
import { t } from '@/i18n';
import { spacing } from '@/theme/tokens';

function Selector() {
  return (
    <>
      <Card>
        <AppText variant="heading">{t('hub.selector.title')}</AppText>
        <AppText muted>{t('hub.selector.body')}</AppText>
        <AppText>{t('hub.benefit1')}</AppText>
        <AppText>{t('hub.benefit2')}</AppText>
        <AppText>{t('hub.benefit3')}</AppText>
      </Card>
      <Button label={t('hub.start')} onPress={() => router.push('/decide/profile')} />
    </>
  );
}

export default function Hub() {
  const [tab, setTab] = useState<'sel' | 'met'>('sel');
  return (
    <Screen title={t('hub.title')} fab>
      <View style={{ flexDirection: 'row', gap: spacing.sm }}>
        <Chip label={t('hub.selector')} selected={tab === 'sel'} onPress={() => setTab('sel')} />
        <Chip label={t('hub.methods')} selected={tab === 'met'} onPress={() => setTab('met')} />
      </View>
      {tab === 'sel' ? <Selector /> : <MethodList />}
    </Screen>
  );
}
