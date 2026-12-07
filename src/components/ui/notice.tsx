import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import type { IconName } from '@/components/ui/icon-tile';
import { FontFamily, Radius, Spacing, withAlpha } from '@/constants/theme';
import { useScheme, useTheme } from '@/hooks/use-theme';

type NoticeProps = {
  title: string;
  message?: string;
  icon: IconName;
  tone?: 'primary' | 'danger' | 'warning' | 'success';
  onPress?: () => void;
};

/** Aviso destacado de una línea (pagos atrasados, pruebas pendientes, etc.). */
export function Notice({ title, message, icon, tone = 'primary', onPress }: NoticeProps) {
  const theme = useTheme();
  const scheme = useScheme();
  const color = theme[tone];

  return (
    <Pressable
      accessibilityRole={onPress ? 'button' : undefined}
      accessibilityLabel={message ? `${title}. ${message}` : title}
      onPress={onPress}
      disabled={!onPress}
      style={({ pressed }) => [
        styles.notice,
        {
          backgroundColor: withAlpha(color, scheme === 'dark' ? 0.16 : 0.09),
          borderColor: withAlpha(color, 0.22),
          opacity: pressed ? 0.85 : 1,
        },
      ]}>
      <Ionicons name={icon} size={22} color={color} />
      <View style={styles.text}>
        <ThemedText style={[styles.title, { color }]}>{title}</ThemedText>
        {message ? (
          <ThemedText type="small" themeColor="textSecondary">
            {message}
          </ThemedText>
        ) : null}
      </View>
      {onPress ? <Ionicons name="chevron-forward" size={18} color={color} /> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  notice: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    paddingVertical: 14,
    paddingHorizontal: Spacing.three,
    borderRadius: Radius.control + 2,
    borderWidth: 1,
  },
  text: { flex: 1, gap: 1 },
  title: { fontFamily: FontFamily.semibold, fontSize: 15, lineHeight: 20 },
});
