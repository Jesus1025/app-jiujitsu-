import { Children, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { elevation, Radius, Spacing } from '@/constants/theme';
import { useScheme, useTheme } from '@/hooks/use-theme';

type StatProps = {
  label: string;
  value: string | number;
  /** Color de la cifra (por ejemplo rojo para montos atrasados). */
  color?: string;
};

/** Cifra destacada con su etiqueta (para paneles y resúmenes). */
export function Stat({ label, value, color }: StatProps) {
  const theme = useTheme();

  return (
    <View style={[styles.stat, { backgroundColor: theme.backgroundElement }]}>
      <ThemedText
        type="number"
        numberOfLines={1}
        adjustsFontSizeToFit
        style={color ? { color } : undefined}>
        {value}
      </ThemedText>
      <ThemedText type="small" themeColor="textSecondary" numberOfLines={2}>
        {label}
      </ThemedText>
    </View>
  );
}

/** Tablero de cifras: una sola pieza dividida por líneas finas, de a dos por fila. */
export function StatGrid({ children }: { children: ReactNode }) {
  const theme = useTheme();
  const scheme = useScheme();
  const count = Children.toArray(children).filter(Boolean).length;

  return (
    <View
      style={[
        styles.grid,
        {
          backgroundColor: theme.border,
          borderColor: theme.border,
          boxShadow: elevation(scheme),
        },
        count === 1 && styles.single,
      ]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: StyleSheet.hairlineWidth,
    borderRadius: Radius.card,
    borderWidth: StyleSheet.hairlineWidth,
    overflow: 'hidden',
  },
  single: { gap: 0 },
  stat: {
    flexGrow: 1,
    flexBasis: '40%',
    paddingVertical: Spacing.three,
    paddingHorizontal: Spacing.three + 2,
    gap: 2,
  },
});
