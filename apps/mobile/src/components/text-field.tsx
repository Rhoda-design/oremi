import { StyleSheet, TextInput, View, type TextInputProps } from 'react-native';
import { colors, radii, sizes, spacing, type } from '@/theme/tokens';
import { AppText } from './text';

interface Props extends TextInputProps {
  label: string;
  error?: string;
}

export function TextField({ label, error, style, ...rest }: Props) {
  return (
    <View style={styles.wrap}>
      <AppText variant="label">{label}</AppText>
      <TextInput
        accessibilityLabel={label}
        maxFontSizeMultiplier={sizes.maxFontScale}
        placeholderTextColor={colors.textMuted}
        style={[styles.input, error ? styles.bad : null, style]}
        {...rest}
      />
      {error ? <AppText variant="small">{error}</AppText> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: spacing.xs },
  input: {
    ...type.body,
    minHeight: sizes.buttonHeight,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    color: colors.text,
    backgroundColor: colors.background,
  },
  bad: { borderColor: colors.text },
});
