/**
 * Sistema de diseño de la app.
 *
 * Inspirado en el mundo del jiu-jitsu: el índigo del gi teñido (aizome), el blanco perla
 * del tejido, el rojo de la barra del cinturón negro y la cinta blanca de los grados.
 * El color principal se reemplaza por el de la academia cuando lo configura.
 */

import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#101726',
    textSecondary: '#596278',
    textTertiary: '#8A91A3',
    background: '#F1F2F6',
    /** Superficie de tarjetas, campos y listas. */
    backgroundElement: '#FFFFFF',
    backgroundSelected: '#E5E8F0',
    border: '#DFE3EC',
    primary: '#2150C4',
    onPrimary: '#FFFFFF',
    danger: '#C8243A',
    success: '#17804F',
    warning: '#A86400',
    /** Panel índigo de los encabezados destacados. */
    ink: '#111A30',
    onInk: '#F3F5FB',
    onInkSecondary: '#A9B2CB',
  },
  dark: {
    text: '#EDF0F7',
    textSecondary: '#A1AAC0',
    textTertiary: '#6C7690',
    background: '#0C1222',
    backgroundElement: '#141C30',
    backgroundSelected: '#1E2842',
    border: '#232E4A',
    primary: '#7096FF',
    onPrimary: '#0C1222',
    danger: '#FF5D6E',
    success: '#3CC48A',
    warning: '#F2A93B',
    ink: '#18233D',
    onInk: '#F3F5FB',
    onInkSecondary: '#A9B2CB',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;
export type Theme = Record<ThemeColor, string>;

/** Familias cargadas en el layout raíz (ver `FontAssets`). */
export const FontFamily = {
  regular: 'Barlow_400Regular',
  medium: 'Barlow_500Medium',
  semibold: 'Barlow_600SemiBold',
  bold: 'Barlow_700Bold',
  display: 'BarlowCondensed_700Bold',
  displayHeavy: 'BarlowCondensed_800ExtraBold',
  displayMedium: 'BarlowCondensed_600SemiBold',
} as const;

export const FontAssets = {
  [FontFamily.regular]: require('@expo-google-fonts/barlow/400Regular/Barlow_400Regular.ttf'),
  [FontFamily.medium]: require('@expo-google-fonts/barlow/500Medium/Barlow_500Medium.ttf'),
  [FontFamily.semibold]: require('@expo-google-fonts/barlow/600SemiBold/Barlow_600SemiBold.ttf'),
  [FontFamily.bold]: require('@expo-google-fonts/barlow/700Bold/Barlow_700Bold.ttf'),
  [FontFamily.display]:
    require('@expo-google-fonts/barlow-condensed/700Bold/BarlowCondensed_700Bold.ttf'),
  [FontFamily.displayHeavy]:
    require('@expo-google-fonts/barlow-condensed/800ExtraBold/BarlowCondensed_800ExtraBold.ttf'),
  [FontFamily.displayMedium]:
    require('@expo-google-fonts/barlow-condensed/600SemiBold/BarlowCondensed_600SemiBold.ttf'),
};

export const Fonts = Platform.select({
  ios: { mono: 'ui-monospace' },
  web: { mono: 'var(--font-mono)' },
  default: { mono: 'monospace' },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

/** Radios por jerarquía: paneles destacados, tarjetas, controles. */
export const Radius = {
  hero: 28,
  card: 20,
  control: 14,
  chip: 999,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 720;

/** Color hex con transparencia (#RRGGBB + alfa 0–1). */
export function withAlpha(hex: string, alpha: number) {
  const value = Math.round(Math.min(1, Math.max(0, alpha)) * 255)
    .toString(16)
    .padStart(2, '0');
  return `${hex.slice(0, 7)}${value}`;
}

/** Luminancia relativa aproximada (0 = negro, 1 = blanco). */
export function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Mezcla dos colores hex (t = 0 devuelve `a`, t = 1 devuelve `b`). */
export function mix(a: string, b: string, t: number) {
  const channel = (hex: string, i: number) => parseInt(hex.slice(i, i + 2), 16);
  return `#${[1, 3, 5]
    .map((i) =>
      Math.round(channel(a, i) + (channel(b, i) - channel(a, i)) * t)
        .toString(16)
        .padStart(2, '0'),
    )
    .join('')}`;
}

/** Sombra suave teñida de índigo (solo en modo claro; en oscuro se usan bordes). */
export function elevation(scheme: 'light' | 'dark', level: 1 | 2 = 1) {
  if (scheme === 'dark') return undefined;
  return level === 1
    ? '0px 1px 2px rgba(16, 23, 38, 0.04), 0px 6px 16px rgba(16, 23, 38, 0.05)'
    : '0px 2px 4px rgba(16, 23, 38, 0.06), 0px 14px 32px rgba(16, 23, 38, 0.10)';
}
