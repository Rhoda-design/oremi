import { Modal, StyleSheet, View } from 'react-native';
import { colors, radii, spacing } from '@/theme/tokens';
import { AppText } from './text';
import { Button } from './button';

interface Props {
  visible: boolean;
  title: string;
  body: string;
  confirmLabel: string;
  cancelLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmDialog(p: Props) {
  return (
    <Modal transparent visible={p.visible} animationType="fade" onRequestClose={p.onCancel}>
      <View style={styles.scrim}>
        <View style={styles.sheet}>
          <AppText variant="heading">{p.title}</AppText>
          <AppText muted>{p.body}</AppText>
          <Button label={p.confirmLabel} onPress={p.onConfirm} />
          <Button label={p.cancelLabel} onPress={p.onCancel} variant="secondary" />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  scrim: {
    flex: 1,
    backgroundColor: colors.primary + '99',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  sheet: {
    backgroundColor: colors.background,
    borderRadius: radii.lg,
    padding: spacing.lg,
    gap: spacing.md,
  },
});
