import { Ionicons } from '@expo/vector-icons';
import type { ComponentProps } from 'react';
import { StyleSheet, View } from 'react-native';

import { withAlpha } from '@/constants/theme';
import { useScheme, useTheme } from '@/hooks/use-theme';

export type IconName = ComponentProps<typeof Ionicons>['name'];

type IconTileProps = {
  name: IconName;
  /** Color del ícono; el fondo es el mismo color, muy suave. */
  color?: string;
  size?: number;
  /** solid: fondo lleno del color y el ícono en blanco. */
  solid?: boolean;
};

/** Ícono dentro de un cuadrado redondeado teñido. */
export function IconTile({ name, color, size = 40, solid }: IconTileProps) {
  const theme = useTheme();
  const scheme = useScheme();
  const tint = color ?? theme.primary;

  return (
    <View
      style={[
        styles.tile,
        {
          width: size,
          height: size,
          borderRadius: size * 0.32,
          backgroundColor: solid ? tint : withAlpha(tint, scheme === 'dark' ? 0.18 : 0.1),
        },
      ]}>
      <Ionicons
        name={name}
        size={Math.round(size * 0.52)}
        color={solid ? (tint === theme.primary ? theme.onPrimary : '#FFFFFF') : tint}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  tile: { alignItems: 'center', justifyContent: 'center' },
});
