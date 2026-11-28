import { Image, StyleSheet, type ImageSourcePropType } from 'react-native';
import { radii } from '@/theme/tokens';

interface Props {
  source: ImageSourcePropType;
  label: string;
  ratio?: number;
  round?: boolean;
}

export function Illustration({ source, label, ratio = 1.5, round = true }: Props) {
  return (
    <Image
      source={source}
      accessibilityLabel={label}
      resizeMode="cover"
      style={[styles.img, { aspectRatio: ratio }, round ? styles.round : null]}
    />
  );
}

const styles = StyleSheet.create({
  img: { width: '100%', maxWidth: '100%' },
  round: { borderRadius: radii.lg },
});
