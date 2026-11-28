import { router } from 'expo-router';
import { View } from 'react-native';
import { AppText } from '@/components/text';
import { Button } from '@/components/button';
import { Chip } from '@/components/chip';
import { Screen } from '@/components/screen';
import { t } from '@/i18n';
import { useSession } from '@/state/session';
import { spacing } from '@/theme/tokens';

const LENGTHS = [26, 27, 28, 29, 30];

export default function CycleLength() {
  const { state, actions } = useSession();
  const next = () => router.push('/calendar/last');
  return (
    <Screen
      title={t('cal.title')}
      footer={
        <>
          <Button label={t('cal.continue')} onPress={next} />
          <Button
            variant="text"
            label={t('cal.length.unsure')}
            onPress={() => {
              actions.setCycle({ length: 28 });
              next();
            }}
          />
        </>
      }
    >
      <AppText variant="small" muted>
        {t('cal.step', { current: '1', total: '4' })}
      </AppText>
      <AppText variant="title">{t('cal.length.title')}</AppText>
      <AppText muted>{t('cal.length.body')}</AppText>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }}>
        {LENGTHS.map((n) => (
          <Chip
            key={n}
            label={t('cal.length.days', { n: String(n) })}
            selected={state.cycle.length === n}
            onPress={() => actions.setCycle({ length: n })}
          />
        ))}
      </View>
    </Screen>
  );
}
