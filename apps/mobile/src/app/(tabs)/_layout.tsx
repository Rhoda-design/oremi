import { Tabs } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { t } from '@/i18n';
import { colors, sizes, spacing, type } from '@/theme/tokens';

function Dot({ focused }: { focused: boolean }) {
  return <View style={[styles.dot, focused ? styles.dotOn : null]} />;
}

const TABS = [
  { name: 'home', label: 'tabs.home' },
  { name: 'learn', label: 'tabs.learn' },
  { name: 'community', label: 'tabs.community' },
  { name: 'profile', label: 'tabs.profile' },
] as const;

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.text,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: { minHeight: sizes.touch + spacing.md, borderTopColor: colors.border },
        tabBarLabelStyle: { ...type.small, fontWeight: '600' },
      }}
    >
      {TABS.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{ title: t(tab.label), tabBarIcon: ({ focused }) => <Dot focused={focused} /> }}
        />
      ))}
      <Tabs.Screen name="ask" options={{ href: null }} />
      <Tabs.Screen name="care" options={{ href: null }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  dot: { width: 20, height: 4, borderRadius: 2, backgroundColor: 'transparent' },
  dotOn: { backgroundColor: colors.primary },
});
