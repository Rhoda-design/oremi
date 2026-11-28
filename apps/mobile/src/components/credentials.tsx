import { PasswordField } from './password-field';
import { TextField } from './text-field';
import { t } from '@/i18n';

interface Props {
  email: string;
  setEmail: (v: string) => void;
  pw: string;
  setPw: (v: string) => void;
  error?: string;
}

export function Credentials({ email, setEmail, pw, setPw, error }: Props) {
  return (
    <>
      <TextField
        label={t('signup.email')}
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <PasswordField value={pw} onChangeText={setPw} error={error} />
    </>
  );
}
