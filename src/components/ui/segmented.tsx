import { Pressable, StyleSheet, Text, View } from 'react-native';

import { elevation, FontFamily, Spacing } from '@/constants/theme';
import { useScheme, useTheme } from '@/hooks/use-theme';
import { tapFeedback } from '@/lib/haptics';

type SegmentedProps<T extends string> = {
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
};

/** Selector de pocas opciones en una fila (ej. Alumno / Apoderado). */
export function Segmented<T extends string>({ options, value, onChange }: SegmentedProps<T>) {
  const theme = useTheme();
  const scheme = useScheme();

  return (
    <View
      accessibilityRole="tablist"
      style={[styles.container, { backgroundColor: theme.backgroundSelected }]}>
      {options.map((option) => {
        const active = option.value === value;
        return (
          <Pressable
            key={option.value}
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
            onPress={() => {
              if (!active) tapFeedback();
              onChange(option.value);
            }}
            style={[
              styles.option,
              active && {
                backgroundColor: scheme === 'dark' ? theme.border : theme.backgroundElement,
                boxShadow: elevation(scheme),
              },
            ]}>
            <Text
              numberOfLines={1}
              style={[
                styles.label,
                { color: active ? theme.text : theme.textSecondary },
                active && styles.labelActive,
              ]}>
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    borderRadius: 14,
    padding: 4,
    gap: 4,
  },
  option: {
    flex: 1,
    minHeight: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.one,
  },
  label: { fontFamily: FontFamily.medium, fontSize: 14 },
  labelActive: { fontFamily: FontFamily.bold },
});
