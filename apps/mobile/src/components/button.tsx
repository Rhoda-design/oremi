import { Pressable, StyleSheet } from 'react-native';
import { colors, radii, sizes, spacing } from '@/theme/tokens';
import { AppText } from './text';

interface Props {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'text';
  disabled?: boolean;
  inverse?: boolean;
}

export function Button({ label, onPress, variant = 'primary', disabled, inverse }: Props) {
  const filled = variant === 'primary';
  const bg = filled ? (inverse ? colors.background : colors.primary) : 'transparent';
  const light = filled !== !!inverse;
  const border =
    variant === 'secondary' ? (inverse ? colors.textInverse : colors.text) : 'transparent';
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      onPress={onPress}
      style={[styles.base, { backgroundColor: bg, borderColor: border }, disabled && styles.off]}
    >
      <AppText variant="label" inverse={light}>
        {label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: sizes.buttonHeight,
    borderRadius: radii.pill,
    borderWidth: 1.5,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  off: { opacity: 0.4 },
});
