import { Ionicons } from '@expo/vector-icons';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { IconTile, type IconName } from '@/components/ui/icon-tile';
import { FontFamily, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type ListItemProps = {
  title: string;
  subtitle?: string | null;
  /** Ícono en un cuadrado teñido a la izquierda (alternativa a `left`). */
  icon?: IconName;
  iconColor?: string;
  left?: ReactNode;
  right?: ReactNode;
  onPress?: () => void;
  destructive?: boolean;
};

/** Fila de lista: elemento a la izquierda, título/subtítulo y detalle a la derecha. */
export function ListItem({
  title,
  subtitle,
  icon,
  iconColor,
  left,
  right,
  onPress,
  destructive,
}: ListItemProps) {
  const theme = useTheme();
  const tint = destructive ? theme.danger : iconColor;

  const content = (
    <>
      {icon ? <IconTile name={icon} color={tint} size={38} /> : left}
      <View style={styles.text}>
        <ThemedText
          numberOfLines={1}
          style={[styles.title, destructive && { color: theme.danger }]}>
          {title}
        </ThemedText>
        {subtitle ? (
          <ThemedText type="small" themeColor="textSecondary" numberOfLines={2}>
            {subtitle}
          </ThemedText>
        ) : null}
      </View>
      {typeof right === 'string' ? (
        <ThemedText type="smallBold" themeColor="textSecondary">
          {right}
        </ThemedText>
      ) : (
        right
      )}
      {onPress && !destructive ? (
        <Ionicons name="chevron-forward" size={18} color={theme.textTertiary} />
      ) : null}
    </>
  );

  if (!onPress) return <View style={styles.row}>{content}</View>;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={subtitle ? `${title}. ${subtitle}` : title}
      onPress={onPress}
      style={({ pressed }) => [
        styles.row,
        styles.pressable,
        pressed && { backgroundColor: theme.backgroundSelected },
      ]}>
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    paddingVertical: Spacing.two,
    minHeight: 52,
  },
  pressable: {
    borderRadius: 14,
    marginHorizontal: -Spacing.two,
    paddingHorizontal: Spacing.two,
  },
  text: { flex: 1, gap: 1 },
  title: { fontFamily: FontFamily.semibold },
});
