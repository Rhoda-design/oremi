import { faq } from '@oremi/shared';
import { AppText } from '@/components/text';
import { Accordion } from '@/components/accordion';
import { Screen } from '@/components/screen';
import { SampleBadge } from '@/components/sample-badge';
import { t } from '@/i18n';

export default function Faq() {
  return (
    <Screen title={t('faq.title')} fab>
      <AppText muted>{t('faq.sub')}</AppText>
      <SampleBadge />
      {faq.map((f) => (
        <Accordion key={f.id} title={f.q}>
          <AppText muted>{f.a}</AppText>
        </Accordion>
      ))}
    </Screen>
  );
}
