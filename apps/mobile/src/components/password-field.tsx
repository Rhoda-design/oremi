import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { t } from '@/i18n';
import { spacing } from '@/theme/tokens';
import { AppText } from './text';
import { TextField } from './text-field';

interface Props {
  value: string;
  onChangeText: (v: string) => void;
  error?: string;
}

export function PasswordField({ value, onChangeText, error }: Props) {
  const [shown, setShown] = useState(false);
  return (
    <View style={styles.wrap}>
      <TextField
        label={t('signup.password')}
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={!shown}
        autoCapitalize="none"
        error={error}
      />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={shown ? t('signup.hide') : t('signup.show')}
        onPress={() => setShown(!shown)}
        style={styles.toggle}
      >
        <AppText variant="label">{shown ? t('signup.hide') : t('signup.show')}</AppText>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: spacing.xs },
  toggle: { alignSelf: 'flex-start', minHeight: 48, justifyContent: 'center' },
});
