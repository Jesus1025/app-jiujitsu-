import { StyleSheet, Text, type TextProps } from 'react-native';

import { FontFamily, Fonts, type ThemeColor } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type ThemedTextProps = TextProps & {
  type?:
    | 'default'
    | 'display'
    | 'title'
    | 'subtitle'
    | 'heading'
    | 'number'
    | 'small'
    | 'smallBold'
    | 'caption'
    | 'link'
    | 'linkPrimary'
    | 'code';
  themeColor?: ThemeColor;
};

export function ThemedText({ style, type = 'default', themeColor, ...rest }: ThemedTextProps) {
  const theme = useTheme();
  const color = type === 'linkPrimary' && !themeColor ? theme.primary : theme[themeColor ?? 'text'];

  return <Text style={[{ color }, styles[type], style]} {...rest} />;
}

/**
 * Escala tipográfica: Barlow Condensed para títulos y cifras (como un marcador de
 * competencia) y Barlow para el texto corrido.
 */
const styles = StyleSheet.create({
  display: {
    fontFamily: FontFamily.displayHeavy,
    fontSize: 44,
    lineHeight: 44,
    letterSpacing: -0.5,
  },
  title: {
    fontFamily: FontFamily.display,
    fontSize: 34,
    lineHeight: 38,
    letterSpacing: -0.3,
  },
  subtitle: {
    fontFamily: FontFamily.display,
    fontSize: 26,
    lineHeight: 30,
  },
  heading: {
    fontFamily: FontFamily.display,
    fontSize: 21,
    lineHeight: 26,
    letterSpacing: 0.1,
  },
  number: {
    fontFamily: FontFamily.display,
    fontSize: 32,
    lineHeight: 36,
    fontVariant: ['tabular-nums'],
  },
  default: {
    fontFamily: FontFamily.medium,
    fontSize: 16,
    lineHeight: 23,
  },
  small: {
    fontFamily: FontFamily.medium,
    fontSize: 14,
    lineHeight: 20,
  },
  smallBold: {
    fontFamily: FontFamily.semibold,
    fontSize: 14,
    lineHeight: 20,
  },
  caption: {
    fontFamily: FontFamily.semibold,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.2,
  },
  link: {
    fontFamily: FontFamily.semibold,
    fontSize: 14,
    lineHeight: 30,
  },
  linkPrimary: {
    fontFamily: FontFamily.semibold,
    fontSize: 15,
    lineHeight: 30,
  },
  code: {
    fontFamily: Fonts.mono,
    fontSize: 12,
  },
});
