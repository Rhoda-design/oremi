import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { colors, radii, spacing } from '@/theme/tokens';

interface Props {
  children: ReactNode;
  onPress?: () => void;
  label?: string;
  strong?: boolean;
}

export function Card({ children, onPress, label, strong }: Props) {
  const style = [styles.card, strong ? styles.strong : null];
  if (!onPress) return <View style={style}>{children}</View>;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={style}
    >
      {children}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    gap: spacing.sm,
  },
  strong: { borderColor: colors.text, borderWidth: 1.5 },
});
