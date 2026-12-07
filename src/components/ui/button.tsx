import { Ionicons } from '@expo/vector-icons';
import type { ComponentProps } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { PressableScale } from '@/components/ui/pressable-scale';
import { FontFamily, Radius, Spacing, withAlpha } from '@/constants/theme';
import { useScheme, useTheme } from '@/hooks/use-theme';
import { tapFeedback } from '@/lib/haptics';

type ButtonProps = {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'md' | 'lg';
  icon?: ComponentProps<typeof Ionicons>['name'];
  loading?: boolean;
  disabled?: boolean;
};

export function Button({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  icon,
  loading,
  disabled,
}: ButtonProps) {
  const theme = useTheme();
  const scheme = useScheme();
  const isDisabled = disabled || loading;

  const background = {
    primary: theme.primary,
    secondary: theme.backgroundElement,
    danger: withAlpha(theme.danger, scheme === 'dark' ? 0.16 : 0.1),
    ghost: 'transparent',
  }[variant];
  const foreground = {
    primary: theme.onPrimary,
    secondary: theme.text,
    danger: theme.danger,
    ghost: theme.primary,
  }[variant];

  return (
    <PressableScale
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      onPress={() => {
        if (variant === 'primary') tapFeedback();
        onPress();
      }}
      disabled={isDisabled}
      scaleTo={variant === 'ghost' ? 0.98 : 0.97}
      style={[
        styles.base,
        size === 'lg' && styles.large,
        variant === 'ghost' && styles.ghost,
        { backgroundColor: background, opacity: isDisabled ? 0.45 : 1 },
        variant === 'secondary' && { borderWidth: 1, borderColor: theme.border },
        variant === 'primary' &&
          scheme === 'light' && { boxShadow: `0px 6px 16px ${withAlpha(theme.primary, 0.28)}` },
      ]}>
      {loading ? (
        <ActivityIndicator color={foreground} />
      ) : (
        <View style={styles.content}>
          {icon ? <Ionicons name={icon} size={size === 'lg' ? 22 : 19} color={foreground} /> : null}
          <Text
            numberOfLines={2}
            style={[styles.label, size === 'lg' && styles.labelLarge, { color: foreground }]}>
            {title}
          </Text>
        </View>
      )}
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 50,
    borderRadius: Radius.control,
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.two,
    alignItems: 'center',
    justifyContent: 'center',
  },
  large: { minHeight: 58, borderRadius: Radius.control + 2 },
  ghost: { minHeight: 44, paddingHorizontal: Spacing.two },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
  },
  label: {
    fontFamily: FontFamily.semibold,
    fontSize: 16,
    lineHeight: 20,
    textAlign: 'center',
  },
  labelLarge: { fontFamily: FontFamily.bold, fontSize: 17 },
});
