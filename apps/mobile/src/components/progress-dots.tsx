import { StyleSheet, View } from 'react-native';
import { colors, spacing } from '@/theme/tokens';
import { t } from '@/i18n';

interface Props {
  total: number;
  current: number;
}

export function ProgressDots({ total, current }: Props) {
  return (
    <View
      accessible
      accessibilityLabel={t('onboarding.progress', { current: current + 1, total })}
      style={styles.row}
    >
      {Array.from({ length: total }, (_, i) => (
        <View key={i} style={[styles.dot, i === current ? styles.on : null]} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: spacing.sm, justifyContent: 'center' },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.border },
  on: { width: 24, backgroundColor: colors.primary },
});
