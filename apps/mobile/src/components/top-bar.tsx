import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import { t } from '@/i18n';
import { sizes, spacing } from '@/theme/tokens';
import { AppText } from './text';
import { QuickExit } from './quick-exit';

interface Props {
  title?: string;
  back: boolean;
  quickExit?: boolean;
  inverse?: boolean;
}

function goBack() {
  if (router.canGoBack()) router.back();
  else router.replace('/home');
}

export function TopBar({ title, back, quickExit, inverse }: Props) {
  return (
    <View style={styles.bar}>
      <View style={styles.side}>
        {back ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={t('common.back')}
            onPress={goBack}
            style={styles.back}
          >
            <AppText variant="heading" inverse={inverse}>
              {'←'}
            </AppText>
          </Pressable>
        ) : null}
      </View>
      <AppText variant="label" inverse={inverse} numberOfLines={1} style={styles.title}>
        {title ?? ''}
      </AppText>
      <View style={[styles.side, styles.right]}>
        {quickExit ? <QuickExit inverse={inverse} /> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    width: '100%',
    maxWidth: sizes.maxContentWidth,
    minHeight: sizes.touch,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.sm,
  },
  side: { width: 80 },
  right: { alignItems: 'flex-end' },
  back: {
    minHeight: sizes.touch,
    minWidth: sizes.touch,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'flex-start',
  },
  title: { flex: 1, minWidth: 0, textAlign: 'center' },
});
