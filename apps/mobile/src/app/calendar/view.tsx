import { router } from 'expo-router';
import { useState } from 'react';
import { daysUntilPeriod, nextPeriodStart, toIso } from '@oremi/shared';
import { AppText } from '@/components/text';
import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { MonthGrid } from '@/components/month-grid';
import { SampleBadge } from '@/components/sample-badge';
import { Screen } from '@/components/screen';
import { MONTH_KEYS } from '@/data/months';
import { t } from '@/i18n';
import { useSession } from '@/state/session';

function headlineFor(left: number | null): string {
  if (left === null) return t('cal.view.unknown');
  if (left > 0) return t('cal.view.until', { n: String(left) });
  if (left === 0) return t('cal.view.today');
  return t('cal.view.late', { n: String(-left) });
}

function Fertile() {
  return (
    <>
      <SampleBadge />
      <Card>
        <AppText variant="label">{t('cal.view.fertile')}</AppText>
        <AppText muted>{t('cal.view.fertile.body')}</AppText>
      </Card>
    </>
  );
}

export default function CalendarView() {
  const { state, actions } = useSession();
  const [logged, setLogged] = useState(false);
  const { lastPeriod, length } = state.cycle;
  const today = toIso(new Date());
  const [y, m] = today.split('-').map(Number);
  const left = lastPeriod ? daysUntilPeriod(today, lastPeriod, length) : null;
  const marked = lastPeriod ? [lastPeriod, nextPeriodStart(lastPeriod, length)] : [];
  const log = () => {
    actions.setCycle({ lastPeriod: today });
    setLogged(true);
  };
  return (
    <Screen
      title={t('cal.title')}
      footer={
        <>
          <Button
            label={logged ? t('cal.view.logged') : t('cal.view.log')}
            disabled={logged}
            onPress={log}
          />
          <Button
            variant="text"
            label={t('cal.view.edit')}
            onPress={() => router.push('/calendar/length')}
          />
        </>
      }
    >
      <AppText variant="title">{`${t(MONTH_KEYS[m - 1])} ${y}`}</AppText>
      <Card strong>
        <AppText variant="heading">{headlineFor(left)}</AppText>
      </Card>
      <MonthGrid year={y} month={m} marked={marked} selected={today} />
      <Fertile />
    </Screen>
  );
}
