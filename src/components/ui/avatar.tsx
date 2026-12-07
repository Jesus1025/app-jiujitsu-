import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';

import { FontFamily, withAlpha } from '@/constants/theme';
import { useScheme, useTheme } from '@/hooks/use-theme';
import { useSignedUrl } from '@/lib/files';

type AvatarProps = {
  name: string;
  photoPath?: string | null;
  size?: number;
  /** Borde claro alrededor (para ponerlo sobre el panel índigo). */
  ring?: boolean;
};

/** Foto de la ficha (desde el almacenamiento privado) o iniciales si no tiene. */
export function Avatar({ name, photoPath, size = 40, ring }: AvatarProps) {
  const theme = useTheme();
  const scheme = useScheme();
  const { data: url } = useSignedUrl(photoPath);
  const initials = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');
  const shape = {
    width: size,
    height: size,
    borderRadius: size / 2,
    borderWidth: ring ? 2 : 0,
    borderColor: withAlpha('#FFFFFF', 0.85),
  };

  if (url) {
    return (
      <Image
        source={{ uri: url, cacheKey: photoPath ?? undefined }}
        style={shape}
        contentFit="cover"
        accessibilityLabel={`Foto de ${name}`}
      />
    );
  }

  return (
    <View
      accessibilityLabel={name}
      style={[
        styles.fallback,
        shape,
        {
          backgroundColor: ring
            ? withAlpha('#FFFFFF', 0.14)
            : withAlpha(theme.primary, scheme === 'dark' ? 0.22 : 0.12),
        },
      ]}>
      <Text
        style={[
          styles.initials,
          { color: ring ? '#FFFFFF' : theme.primary, fontSize: Math.round(size * 0.4) },
        ]}>
        {initials}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  fallback: { alignItems: 'center', justifyContent: 'center' },
  initials: { fontFamily: FontFamily.display, letterSpacing: 0.5 },
});
