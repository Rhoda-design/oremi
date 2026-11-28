import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText } from '@/components/text';
import { Button } from '@/components/button';
import { Illustration } from '@/components/illustration';
import { ProgressDots } from '@/components/progress-dots';
import { Screen } from '@/components/screen';
import type { Key } from '@/i18n';
import { t } from '@/i18n';
import { IMAGES } from '@/data/images';
import { spacing } from '@/theme/tokens';

const SLIDES: { title: Key; body: Key; alt: Key; image: number }[] = [
  {
    title: 'promise.title',
    body: 'promise.body',
    alt: 'slide.img.privacy',
    image: IMAGES.slidePrivacy,
  },
  {
    title: 'promise.s2.title',
    body: 'promise.s2.body',
    alt: 'slide.img.options',
    image: IMAGES.slideOptions,
  },
  {
    title: 'promise.s3.title',
    body: 'promise.s3.body',
    alt: 'slide.img.doctor',
    image: IMAGES.slideDoctor,
  },
];

export default function PromiseScreen() {
  const [step, setStep] = useState(0);
  const last = step === SLIDES.length - 1;
  const slide = SLIDES[step];
  return (
    <Screen
      pageTitle={t('promise.title')}
      quickExit
      back
      footer={
        <>
          <ProgressDots total={SLIDES.length} current={step} />
          <Button
            label={last ? t('promise.cta') : t('promise.next')}
            onPress={() => (last ? router.push('/age') : setStep(step + 1))}
          />
          {last ? null : (
            <Button variant="text" label={t('promise.skip')} onPress={() => router.push('/age')} />
          )}
        </>
      }
    >
      <View style={styles.slide}>
        <Illustration source={slide.image} label={t(slide.alt)} />
        <AppText variant="title">{t(slide.title)}</AppText>
        <AppText muted>{t(slide.body)}</AppText>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  slide: { minHeight: 280, gap: spacing.md },
});
