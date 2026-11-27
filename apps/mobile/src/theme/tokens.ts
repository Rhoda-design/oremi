// Black, white and grey only. Brand colours later = change this file only.
export const colors = {
  background: '#FFFFFF',
  surface: '#F4F4F4',
  surfaceStrong: '#E6E6E6',
  border: '#D4D4D4',
  borderStrong: '#7A7A7A',
  text: '#000000',
  textMuted: '#5C5C5C',
  textInverse: '#FFFFFF',
  primary: '#000000',
  onPrimary: '#FFFFFF',
  disabled: '#B8B8B8',
} as const;

export const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48 } as const;

export const radii = { sm: 8, md: 16, lg: 24, pill: 999 } as const;

export const type = {
  title: { fontSize: 28, lineHeight: 36, fontWeight: '700' },
  heading: { fontSize: 20, lineHeight: 28, fontWeight: '600' },
  body: { fontSize: 16, lineHeight: 24, fontWeight: '400' },
  small: { fontSize: 14, lineHeight: 20, fontWeight: '400' },
  label: { fontSize: 14, lineHeight: 20, fontWeight: '600' },
} as const;

export const sizes = {
  touch: 48,
  buttonHeight: 52,
  maxFontScale: 2,
  maxContentWidth: 560,
} as const;

export type TextVariant = keyof typeof type;
