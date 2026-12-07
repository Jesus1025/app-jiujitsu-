import { StyleSheet, Text, View } from 'react-native';

import { FontFamily, withAlpha } from '@/constants/theme';
import { useScheme, useTheme } from '@/hooks/use-theme';

type Tone = 'neutral' | 'primary' | 'success' | 'warning' | 'danger';

/** Etiqueta pequeña de estado, rellena con un tono suave. */
export function Badge({ label, tone = 'neutral' }: { label: string; tone?: Tone }) {
  const theme = useTheme();
  const scheme = useScheme();
  const color = {
    neutral: theme.textSecondary,
    primary: theme.primary,
    success: theme.success,
    warning: theme.warning,
    danger: theme.danger,
  }[tone];

  return (
    <View
      style={[styles.badge, { backgroundColor: withAlpha(color, scheme === 'dark' ? 0.2 : 0.12) }]}>
      <Text style={[styles.label, { color }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    borderRadius: 999,
    paddingHorizontal: 9,
    paddingVertical: 3,
    alignSelf: 'flex-start',
  },
  label: { fontFamily: FontFamily.semibold, fontSize: 12, lineHeight: 16 },
});
