import { Redirect, router } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { AppText } from '@/components/text';
import { Button } from '@/components/button';
import { Screen } from '@/components/screen';
import { t } from '@/i18n';
import { useSession } from '@/state/session';
import { spacing } from '@/theme/tokens';

export default function Splash() {
  const { state } = useSession();
  if (state.ageOk) return <Redirect href="/home" />;
  return (
    <Screen
      fixed
      back={false}
      footer={<Button label={t('splash.start')} onPress={() => router.push('/language')} />}
    >
      <View style={styles.center}>
        <AppText variant="title">{t('splash.title')}</AppText>
        <AppText muted center>
          {t('splash.tagline')}
        </AppText>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: { minHeight: 360, alignItems: 'center', justifyContent: 'center', gap: spacing.md },
});
