import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { t } from '@/i18n';
import { spacing } from '@/theme/tokens';
import { AppText } from './text';
import { Chip } from './chip';

export function FeedbackPrompt() {
  const [answered, setAnswered] = useState(false);
  if (answered) return <AppText muted>{t('common.helpful.thanks')}</AppText>;
  return (
    <View style={styles.box}>
      <AppText variant="label">{t('common.helpful.q')}</AppText>
      <View style={styles.row}>
        <Chip label={t('common.helpful.yes')} onPress={() => setAnswered(true)} />
        <Chip label={t('common.helpful.no')} onPress={() => setAnswered(true)} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { gap: spacing.sm },
  row: { flexDirection: 'row', gap: spacing.sm, flexWrap: 'wrap' },
});
