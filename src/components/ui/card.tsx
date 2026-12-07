import type { PropsWithChildren } from 'react';
import { type StyleProp, StyleSheet, View, type ViewStyle } from 'react-native';

import { elevation, Radius, Spacing } from '@/constants/theme';
import { useScheme, useTheme } from '@/hooks/use-theme';

type CardProps = PropsWithChildren<{
  /** ink: panel índigo destacado (encabezados, tarjeta del cinturón). */
  tone?: 'default' | 'ink';
  style?: StyleProp<ViewStyle>;
}>;

export function Card({ children, tone = 'default', style }: CardProps) {
  const theme = useTheme();
  const scheme = useScheme();
  const ink = tone === 'ink';

  return (
    <View
      style={[
        styles.card,
        ink
          ? [styles.ink, { backgroundColor: theme.ink, boxShadow: elevation(scheme, 2) }]
          : {
              backgroundColor: theme.backgroundElement,
              borderColor: theme.border,
              borderWidth: scheme === 'dark' ? StyleSheet.hairlineWidth : 0,
              boxShadow: elevation(scheme),
            },
        style,
      ]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: Spacing.two,
    padding: Spacing.three,
    borderRadius: Radius.card,
  },
  ink: {
    borderRadius: Radius.hero,
    padding: Spacing.four,
    gap: Spacing.three,
    overflow: 'hidden',
  },
});
