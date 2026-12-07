import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { IconTile, type IconName } from '@/components/ui/icon-tile';
import { PressableScale } from '@/components/ui/pressable-scale';
import { elevation, FontFamily, Radius, Spacing, withAlpha } from '@/constants/theme';
import { useScheme, useTheme } from '@/hooks/use-theme';
import { tapFeedback } from '@/lib/haptics';

type QuickActionProps = {
  title: string;
  icon: IconName;
  onPress: () => void;
  /** La acción principal de la pantalla va rellena con el color de la academia. */
  primary?: boolean;
};

/** Mosaico de acción rápida (ícono arriba, texto abajo), de a dos por fila. */
export function QuickAction({ title, icon, onPress, primary }: QuickActionProps) {
  const theme = useTheme();
  const scheme = useScheme();

  return (
    <PressableScale
      accessibilityRole="button"
      accessibilityLabel={title}
      onPress={() => {
        tapFeedback();
        onPress();
      }}
      style={[
        styles.tile,
        primary
          ? {
              backgroundColor: theme.primary,
              boxShadow:
                scheme === 'light' ? `0px 10px 24px ${withAlpha(theme.primary, 0.3)}` : undefined,
            }
          : {
              backgroundColor: theme.backgroundElement,
              borderWidth: scheme === 'dark' ? StyleSheet.hairlineWidth : 0,
              borderColor: theme.border,
              boxShadow: elevation(scheme),
            },
      ]}>
      <IconTile name={icon} color={primary ? theme.onPrimary : undefined} size={40} />
      <ThemedText numberOfLines={2} style={[styles.label, primary && { color: theme.onPrimary }]}>
        {title}
      </ThemedText>
    </PressableScale>
  );
}

export function QuickActionGrid({ children }: { children: React.ReactNode }) {
  return <View style={styles.grid}>{children}</View>;
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.two + 2 },
  tile: {
    flexGrow: 1,
    flexBasis: '40%',
    minHeight: 112,
    borderRadius: Radius.card,
    padding: Spacing.three,
    justifyContent: 'space-between',
    gap: Spacing.three,
  },
  label: { fontFamily: FontFamily.bold, fontSize: 16, lineHeight: 20 },
});
