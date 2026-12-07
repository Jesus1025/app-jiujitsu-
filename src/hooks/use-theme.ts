/**
 * Learn more about light and dark modes:
 * https://docs.expo.dev/guides/color-schemes/
 */

import { Colors, luminance, mix, type Theme } from '@/constants/theme';
import { useOptionalAcademy } from '@/features/academies/active-academy';
import { useColorScheme } from '@/hooks/use-color-scheme';

/** Texto oscuro o blanco según qué se lee mejor sobre el color dado. */
function readableOn(hex: string) {
  return luminance(hex) > 0.6 ? '#101726' : '#FFFFFF';
}

/** 'light' o 'dark' según el sistema. */
export function useScheme(): 'light' | 'dark' {
  return useColorScheme() === 'dark' ? 'dark' : 'light';
}

/**
 * Colores del tema. El color principal es el de la academia activa si lo configuró: se
 * aclara u oscurece lo justo para que se lea sobre el fondo, y tiñe el panel índigo.
 */
export function useTheme(): Theme {
  const scheme = useScheme();
  const base = Colors[scheme];
  const brand = useOptionalAcademy()?.academy.primary_color;

  if (!brand || !/^#[0-9A-Fa-f]{6}$/.test(brand)) return base;

  const light = luminance(brand);
  let primary = brand;
  if (scheme === 'dark' && light < 0.32) primary = mix(brand, '#FFFFFF', 0.38);
  if (scheme === 'light' && light > 0.72) primary = mix(brand, '#101726', 0.35);

  return {
    ...base,
    primary,
    onPrimary: readableOn(primary),
    ink: mix(brand, scheme === 'dark' ? '#0C1222' : '#0A0F1C', 0.8),
  };
}
