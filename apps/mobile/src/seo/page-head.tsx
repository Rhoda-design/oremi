import Head from 'expo-router/head';
import { usePathname } from 'expo-router';
import { t } from '@/i18n';
import { absoluteUrl, isIndexable } from './site';

interface Props {
  title?: string;
  description?: string;
}

// Sets the browser tab title and share tags for the current screen. Does nothing on phones.
export function PageHead({ title, description }: Props) {
  const path = usePathname();
  const fullTitle = title ? t('seo.titleFormat', { title }) : t('seo.title');
  const text = description ?? t('seo.description');
  const url = absoluteUrl(path);
  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={text} />
      <meta name="robots" content={isIndexable(path) ? 'index, follow' : 'noindex, nofollow'} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={text} />
      <meta property="og:url" content={url} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={text} />
    </Head>
  );
}
