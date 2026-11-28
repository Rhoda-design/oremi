import type { ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, sizes, spacing } from '@/theme/tokens';
import { PageHead } from '@/seo/page-head';
import { AiButton } from './ai-button';
import { OfflineBanner } from './offline-banner';
import { TopBar } from './top-bar';

interface Props {
  title?: string;
  pageTitle?: string;
  back?: boolean;
  footer?: ReactNode;
  children: ReactNode;
  needsConnection?: boolean;
  quickExit?: boolean;
  inverse?: boolean;
  fixed?: boolean;
  fab?: boolean;
}

export function Screen(p: Props) {
  const bg = p.inverse ? colors.primary : colors.background;
  const body = (
    <View style={styles.content}>
      {p.needsConnection ? <OfflineBanner /> : null}
      {p.children}
    </View>
  );
  return (
    <SafeAreaView style={[styles.root, { backgroundColor: bg }]}>
      <PageHead title={p.title ?? p.pageTitle} />
      <TopBar
        title={p.title}
        back={p.back ?? !!p.title}
        quickExit={p.quickExit}
        inverse={p.inverse}
      />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {p.fixed ? body : <ScrollView keyboardShouldPersistTaps="handled">{body}</ScrollView>}
        {p.footer ? <View style={styles.footer}>{p.footer}</View> : null}
      </KeyboardAvoidingView>
      {p.fab ? <AiButton /> : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, alignItems: 'center' },
  flex: { flex: 1, width: '100%', maxWidth: sizes.maxContentWidth },
  content: { padding: spacing.md, gap: spacing.md, width: '100%' },
  footer: { padding: spacing.md, gap: spacing.sm },
});
