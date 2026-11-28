import { useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { colors, radii, sizes, spacing } from '@/theme/tokens';
import { AppText } from './text';

interface Props {
  title: string;
  children: ReactNode;
  startOpen?: boolean;
}

export function Accordion({ title, children, startOpen }: Props) {
  const [open, setOpen] = useState(!!startOpen);
  return (
    <View style={styles.box}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={title}
        accessibilityState={{ expanded: open }}
        onPress={() => setOpen(!open)}
        style={styles.head}
      >
        <AppText variant="label" style={styles.title}>
          {title}
        </AppText>
        <AppText muted>{open ? '−' : '+'}</AppText>
      </Pressable>
      {open ? <View style={styles.body}>{children}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { backgroundColor: colors.surface, borderRadius: radii.md },
  head: {
    minHeight: sizes.touch,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    padding: spacing.md,
  },
  title: { flex: 1, minWidth: 0 },
  body: { paddingHorizontal: spacing.md, paddingBottom: spacing.md, gap: spacing.sm },
});
