import { router } from 'expo-router';
import { useState } from 'react';
import { checkPassword, passwordOk } from '@oremi/shared';
import { AppText } from '@/components/text';
import { Button } from '@/components/button';
import { Choice } from '@/components/choice';
import { Credentials } from '@/components/credentials';
import { Screen } from '@/components/screen';
import { SocialButtons } from '@/components/social-buttons';
import type { Key } from '@/i18n';
import { t } from '@/i18n';
import { useSession } from '@/state/session';

const RULE_KEY: Record<string, Key> = {
  length: 'signup.rule.length',
  special: 'signup.rule.special',
  numbers: 'signup.rule.numbers',
};

function Rules({ pw }: { pw: string }) {
  return (
    <>
      {checkPassword(pw).map((r) => (
        <AppText key={r.id} variant="small" muted={!r.ok}>
          {`${r.ok ? '✓' : '○'} ${t(RULE_KEY[r.id])}`}
        </AppText>
      ))}
    </>
  );
}

export default function SignUp() {
  const { actions } = useSession();
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');
  const [agree, setAgree] = useState(false);
  const [tried, setTried] = useState(false);
  const submit = () => {
    setTried(true);
    if (!email.includes('@') || !passwordOk(pw) || !agree) return;
    actions.patch({ signedIn: true, email });
    router.replace('/home');
  };
  return (
    <Screen
      title={t('signup.title')}
      footer={
        <>
          <Button label={t('signup.cta')} onPress={submit} />
          <SocialButtons />
          <Button
            variant="text"
            label={t('signup.have')}
            onPress={() => router.replace('/auth/signin')}
          />
        </>
      }
    >
      <AppText muted>{t('signup.body')}</AppText>
      <Credentials
        email={email}
        setEmail={setEmail}
        pw={pw}
        setPw={setPw}
        error={tried && pw.length < 8 ? t('signup.error') : undefined}
      />
      <Rules pw={pw} />
      <Choice multi label={t('signup.terms')} selected={agree} onPress={() => setAgree(!agree)} />
    </Screen>
  );
}
