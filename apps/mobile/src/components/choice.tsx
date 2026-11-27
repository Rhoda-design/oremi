import { Pressable, StyleSheet, View } from 'react-native';
import { colors, radii, sizes, spacing } from '@/theme/tokens';
import { AppText } from './text';

interface Props {
  label: string;
  description?: string;
  selected: boolean;
  onPress: () => void;
  multi?: boolean;
}

export function Choice({ label, description, selected, onPress, multi }: Props) {
  return (
    <Pressable
      accessibilityRole={multi ? 'checkbox' : 'radio'}
      accessibilityLabel={label}
      accessibilityState={{ checked: selected }}
      onPress={onPress}
      style={[styles.row, selected ? styles.on : null]}
    >
      <View style={[styles.mark, multi ? styles.square : null, selected ? styles.filled : null]} />
      <View style={styles.text}>
        <AppText variant="label">{label}</AppText>
        {description ? (
          <AppText variant="small" muted>
            {description}
          </AppText>
        ) : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: sizes.touch,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radii.md,
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  on: { borderColor: colors.text, backgroundColor: colors.surface },
  mark: {
    width: 22,
    height: 22,
    borderRadius: radii.pill,
    borderWidth: 2,
    borderColor: colors.text,
  },
  square: { borderRadius: 6 },
  filled: { backgroundColor: colors.primary },
  text: { flex: 1, gap: 2 },
});
