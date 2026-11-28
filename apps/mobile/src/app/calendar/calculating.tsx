import { router } from 'expo-router';
import { useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { AppText } from '@/components/text';
import { Screen } from '@/components/screen';
import { t } from '@/i18n';
import { colors } from '@/theme/tokens';

export default function Calculating() {
  useEffect(() => {
    const id = setTimeout(() => router.replace('/calendar/view'), 1500);
    return () => clearTimeout(id);
  }, []);
  return (
    <Screen title={t('cal.title')} fixed>
      <View style={{ minHeight: 320, alignItems: 'center', justifyContent: 'center', gap: 16 }}>
        <ActivityIndicator color={colors.primary} accessibilityLabel={t('cal.calc.title')} />
        <AppText variant="heading">{t('cal.calc.title')}</AppText>
        <AppText muted>{t('cal.calc.body')}</AppText>
      </View>
    </Screen>
  );
}
