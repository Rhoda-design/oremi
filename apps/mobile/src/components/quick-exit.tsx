import { Linking, Pressable, StyleSheet } from 'react-native';
import { t } from '@/i18n';
import { colors, radii, sizes, spacing } from '@/theme/tokens';
import { AppText } from './text';

// Leaves the app for a neutral site. Placeholder behaviour: confirm the exact exit target in design.
export function QuickExit({ inverse }: { inverse?: boolean }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={t('common.quickExit')}
      onPress={() => Linking.openURL('https://www.google.com')}
      style={[styles.btn, inverse ? styles.inverse : null]}
    >
      <AppText variant="label" inverse={!inverse}>
        {t('common.quickExitLabel')}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    minHeight: sizes.touch,
    minWidth: sizes.touch,
    paddingHorizontal: spacing.sm,
    borderRadius: radii.pill,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  inverse: { backgroundColor: colors.background },
});
