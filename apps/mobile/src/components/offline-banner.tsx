import { t } from '@/i18n';
import { useOnline } from '@/hooks/use-online';
import { Banner } from './banner';

export function OfflineBanner() {
  if (useOnline()) return null;
  return <Banner text={t('offline.banner')} tone="warn" />;
}
