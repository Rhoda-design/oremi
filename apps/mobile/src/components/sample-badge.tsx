import { StyleSheet, View } from 'react-native';
import { t } from '@/i18n';
import { colors, radii, spacing } from '@/theme/tokens';
import { AppText } from './text';

export function SampleBadge() {
  return (
    <View style={styles.badge} accessibilityLabel={t('common.sampleNote')}>
      <AppText variant="small" muted>
        {t('common.sample')}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.borderStrong,
    borderRadius: radii.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
  },
});
