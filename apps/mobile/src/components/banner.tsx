import { StyleSheet, View } from 'react-native';
import { colors, radii, spacing } from '@/theme/tokens';
import { AppText } from './text';

interface Props {
  text: string;
  tone?: 'info' | 'warn';
}

export function Banner({ text, tone = 'info' }: Props) {
  const warn = tone === 'warn';
  return (
    <View accessibilityRole="alert" style={[styles.box, warn ? styles.warn : null]}>
      <AppText variant="small" inverse={warn}>
        {text}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { backgroundColor: colors.surfaceStrong, borderRadius: radii.md, padding: spacing.md },
  warn: { backgroundColor: colors.primary },
});
