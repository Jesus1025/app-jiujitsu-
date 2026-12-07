import {
  DarkTheme,
  DefaultTheme,
  type NativeStackNavigationOptions,
  type Theme as NavigationTheme,
} from 'expo-router';

import { FontFamily } from '@/constants/theme';
import { useScheme, useTheme } from '@/hooks/use-theme';

/** Tema de React Navigation con los colores y fuentes de la app. */
export function useNavigationTheme(): NavigationTheme {
  const theme = useTheme();
  const scheme = useScheme();
  const base = scheme === 'dark' ? DarkTheme : DefaultTheme;

  return {
    ...base,
    colors: {
      ...base.colors,
      primary: theme.primary,
      background: theme.background,
      card: theme.background,
      text: theme.text,
      border: theme.border,
      notification: theme.danger,
    },
    fonts: {
      regular: { fontFamily: FontFamily.regular, fontWeight: '400' },
      medium: { fontFamily: FontFamily.medium, fontWeight: '500' },
      bold: { fontFamily: FontFamily.semibold, fontWeight: '600' },
      heavy: { fontFamily: FontFamily.bold, fontWeight: '700' },
    },
  };
}

/** Encabezado de las pantallas apiladas: sin sombra, título condensado y color de marca. */
export function useStackScreenOptions(): NativeStackNavigationOptions {
  const theme = useTheme();

  return {
    headerBackButtonDisplayMode: 'minimal',
    headerShadowVisible: false,
    headerTintColor: theme.primary,
    headerStyle: { backgroundColor: theme.background },
    headerTitleStyle: { fontFamily: FontFamily.display, fontSize: 21, color: theme.text },
    contentStyle: { backgroundColor: theme.background },
  };
}
