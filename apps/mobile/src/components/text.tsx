import { Text, type TextProps } from 'react-native';
import { colors, sizes, type, type TextVariant } from '@/theme/tokens';

interface Props extends TextProps {
  variant?: TextVariant;
  muted?: boolean;
  inverse?: boolean;
  center?: boolean;
}

export function AppText({ variant = 'body', muted, inverse, center, style, ...rest }: Props) {
  const color = inverse ? colors.textInverse : muted ? colors.textMuted : colors.text;
  const isHeader = variant === 'title' || variant === 'heading';
  return (
    <Text
      maxFontSizeMultiplier={sizes.maxFontScale}
      accessibilityRole={isHeader ? 'header' : undefined}
      style={[type[variant], { color }, center ? { textAlign: 'center' } : null, style]}
      {...rest}
    />
  );
}
