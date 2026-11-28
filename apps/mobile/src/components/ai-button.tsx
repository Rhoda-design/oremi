import { router } from 'expo-router';
import { Pressable, StyleSheet } from 'react-native';
import { t } from '@/i18n';
import { colors, radii, sizes, spacing } from '@/theme/tokens';
import { AppText } from './text';

export function AiButton() {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={t('home.aiLabel')}
      onPress={() => router.push('/ask')}
      style={styles.fab}
    >
      <AppText variant="label" inverse>
        {t('home.aiLabel')}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  fab: {
    position: 'absolute',
    right: spacing.md,
    bottom: spacing.md,
    minHeight: sizes.touch,
    paddingHorizontal: spacing.lg,
    borderRadius: radii.pill,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
