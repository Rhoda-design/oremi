import { router } from 'expo-router';
import { methods } from '@oremi/shared';
import { t } from '@/i18n';
import { AppText } from './text';
import { Illustration } from './illustration';
import { ListItem } from './list-item';
import { IMAGES } from '@/data/images';

export function MethodList() {
  return (
    <>
      <Illustration source={IMAGES.methodsHero} label={t('methods.hero')} />
      <AppText variant="small" muted>
        {t('methods.count', { n: String(methods.length) })}
      </AppText>
      {methods.map((m) => (
        <ListItem key={m.id} title={m.name} onPress={() => router.push(`/methods/${m.id}`)} />
      ))}
    </>
  );
}
