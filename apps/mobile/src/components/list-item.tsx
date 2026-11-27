import { Pressable, StyleSheet, View } from 'react-native';
import { colors, sizes, spacing } from '@/theme/tokens';
import { AppText } from './text';

interface Props {
  title: string;
  subtitle?: string;
  onPress: () => void;
  right?: string;
}

export function ListItem({ title, subtitle, onPress, right }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={subtitle ? `${title}. ${subtitle}` : title}
      onPress={onPress}
      style={styles.row}
    >
      <View style={styles.text}>
        <AppText variant="label">{title}</AppText>
        {subtitle ? (
          <AppText variant="small" muted>
            {subtitle}
          </AppText>
        ) : null}
      </View>
      {right ? (
        <AppText variant="small" muted>
          {right}
        </AppText>
      ) : null}
      <AppText muted>{'›'}</AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: sizes.touch,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  text: { flex: 1, gap: 2 },
});
