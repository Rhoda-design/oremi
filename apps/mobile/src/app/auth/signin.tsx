import { router } from 'expo-router';
import { useState } from 'react';
import { AppText } from '@/components/text';
import { Button } from '@/components/button';
import { Credentials } from '@/components/credentials';
import { Screen } from '@/components/screen';
import { SocialButtons } from '@/components/social-buttons';
import { t } from '@/i18n';
import { useSession } from '@/state/session';

export default function SignIn() {
  const { actions } = useSession();
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');
  const [tried, setTried] = useState(false);
  const bad = !email.includes('@') || pw.length === 0;
  const submit = () => {
    setTried(true);
    if (bad) return;
    actions.patch({ signedIn: true, email });
    router.replace('/home');
  };
  return (
    <Screen
      title={t('signin.title')}
      footer={
        <>
          <Button label={t('signin.cta')} onPress={submit} />
          <SocialButtons />
          <Button
            variant="text"
            label={t('signin.new')}
            onPress={() => router.replace('/auth/signup')}
          />
        </>
      }
    >
      <AppText muted>{t('signin.body')}</AppText>
      <Credentials
        email={email}
        setEmail={setEmail}
        pw={pw}
        setPw={setPw}
        error={tried && bad ? t('signin.error') : undefined}
      />
    </Screen>
  );
}
