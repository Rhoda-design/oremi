import { router } from 'expo-router';
import { useState } from 'react';
import { assess, redFlags } from '@oremi/shared';
import { AppText } from '@/components/text';
import { Button } from '@/components/button';
import { Choice } from '@/components/choice';
import { Screen } from '@/components/screen';
import { SEVERITIES, SYMPTOMS } from '@/data/questions';
import { t } from '@/i18n';

function SeverityPicker({ value, onChange }: { value: string; onChange: (id: string) => void }) {
  return (
    <>
      <AppText variant="heading">{t('severity.title')}</AppText>
      {SEVERITIES.map((s) => (
        <Choice
          key={s.id}
          label={t(s.key)}
          selected={value === s.id}
          onPress={() => onChange(s.id)}
        />
      ))}
    </>
  );
}

export default function Symptoms() {
  const [picked, setPicked] = useState<string[]>([]);
  const [severity, setSeverity] = useState('mild');
  const toggle = (id: string) =>
    setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  const next = () => {
    if (assess({ symptoms: picked }, redFlags).level === 'urgent') router.replace('/red-flag');
    else
      router.push({
        pathname: '/checkin/outcome',
        params: { symptoms: picked.join(','), severity },
      });
  };
  return (
    <Screen
      title={t('symptoms.title')}
      quickExit
      footer={<Button label={t('common.next')} disabled={picked.length === 0} onPress={next} />}
    >
      <AppText muted>{t('symptoms.hint')}</AppText>
      {SYMPTOMS.map((s) => (
        <Choice
          key={s.id}
          multi
          label={t(s.key)}
          selected={picked.includes(s.id)}
          onPress={() => toggle(s.id)}
        />
      ))}
      <SeverityPicker value={severity} onChange={setSeverity} />
    </Screen>
  );
}
