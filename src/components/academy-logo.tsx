import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { FontFamily, Spacing } from '@/constants/theme';
import { useOptionalAcademy } from '@/features/academies/active-academy';
import { useTheme } from '@/hooks/use-theme';
import { useSignedUrl } from '@/lib/files';

/** Iniciales de la academia (máximo dos letras). */
function monogram(name: string) {
  return name
    .split(/\s+/)
    .filter((word) => word.length > 2 || /^[A-Z]/.test(word))
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join('');
}

/** Logo (o monograma) de la academia activa. */
export function AcademyMark({ size = 34 }: { size?: number }) {
  const theme = useTheme();
  const active = useOptionalAcademy();
  const { data: logoUrl } = useSignedUrl(active?.academy.logo_path);
  if (!active) return null;

  const shape = { width: size, height: size, borderRadius: size * 0.28 };
  if (logoUrl) {
    return (
      <Image
        source={{ uri: logoUrl, cacheKey: active.academy.logo_path ?? undefined }}
        style={shape}
        contentFit="contain"
        accessibilityLabel={`Logo de ${active.academy.name}`}
      />
    );
  }
  return (
    <View style={[styles.monogram, shape, { backgroundColor: theme.primary }]}>
      <Text style={[styles.monogramText, { color: theme.onPrimary, fontSize: size * 0.44 }]}>
        {monogram(active.academy.name)}
      </Text>
    </View>
  );
}

/** Logo y nombre de la academia activa (para el encabezado). */
export function AcademyTitle() {
  const active = useOptionalAcademy();
  if (!active) return null;

  return (
    <View style={styles.row}>
      <AcademyMark />
      <ThemedText type="heading" numberOfLines={1} style={styles.name}>
        {active.academy.name}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: Spacing.two + 2, maxWidth: 300 },
  name: { fontSize: 22, flexShrink: 1 },
  monogram: { alignItems: 'center', justifyContent: 'center' },
  monogramText: { fontFamily: FontFamily.displayHeavy, letterSpacing: 0.5 },
});
