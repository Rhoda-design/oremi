import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { t } from '@/i18n';
import { colors, spacing } from '@/theme/tokens';
import { AppText } from './text';
import { Button } from './button';

interface BoxProps {
  title: string;
  body: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({ title, body, actionLabel, onAction }: BoxProps) {
  return (
    <View style={styles.box}>
      <AppText variant="heading" center>
        {title}
      </AppText>
      <AppText muted center>
        {body}
      </AppText>
      {actionLabel && onAction ? (
        <Button label={actionLabel} onPress={onAction} variant="secondary" />
      ) : null}
    </View>
  );
}

export function ErrorState({ onRetry }: { onRetry: () => void }) {
  return (
    <EmptyState
      title={t('error.title')}
      body={t('error.body')}
      actionLabel={t('common.retry')}
      onAction={onRetry}
    />
  );
}

export function LoadingState() {
  return (
    <View style={styles.box} accessibilityLabel={t('common.loading')}>
      <ActivityIndicator color={colors.text} />
      <AppText muted>{t('common.loading')}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { alignItems: 'center', gap: spacing.md, padding: spacing.xl },
});
