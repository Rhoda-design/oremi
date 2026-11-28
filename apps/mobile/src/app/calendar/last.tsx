import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';
import { AppText } from '@/components/text';
import { Button } from '@/components/button';
import { MonthGrid } from '@/components/month-grid';
import { Screen } from '@/components/screen';
import { MONTH_KEYS } from '@/data/months';
import { t } from '@/i18n';
import { useSession } from '@/state/session';

export default function LastPeriod() {
  const { state, actions } = useSession();
  const now = new Date();
  const [ym, setYm] = useState({ y: now.getUTCFullYear(), m: now.getUTCMonth() + 1 });
  const [pick, setPick] = useState<string | null>(state.cycle.lastPeriod);
  const shift = (d: number) => {
    const total = ym.y * 12 + (ym.m - 1) + d;
    setYm({ y: Math.floor(total / 12), m: (total % 12) + 1 });
  };
  const go = (iso: string | null) => {
    actions.setCycle({ lastPeriod: iso });
    router.push('/calendar/method');
  };
  return (
    <Screen
      title={t('cal.title')}
      footer={
        <>
          <Button label={t('cal.continue')} disabled={!pick} onPress={() => go(pick)} />
          <Button variant="text" label={t('cal.last.unsure')} onPress={() => go(null)} />
        </>
      }
    >
      <AppText variant="small" muted>
        {t('cal.step', { current: '2', total: '4' })}
      </AppText>
      <AppText variant="title">{t('cal.last.title')}</AppText>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <Button variant="text" label={t('cal.last.prev')} onPress={() => shift(-1)} />
        <AppText variant="label">{`${t(MONTH_KEYS[ym.m - 1])} ${ym.y}`}</AppText>
        <Button variant="text" label={t('cal.last.next')} onPress={() => shift(1)} />
      </View>
      <MonthGrid year={ym.y} month={ym.m} selected={pick} onPick={setPick} />
    </Screen>
  );
}
