import type { PropsWithChildren, ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Card } from '@/components/ui/card';
import { Spacing } from '@/constants/theme';

type SectionProps = PropsWithChildren<{
  title: string;
  action?: ReactNode;
}>;

/** Bloque con título por encima (y acción opcional a la derecha) y su contenido en una tarjeta. */
export function Section({ title, action, children }: SectionProps) {
  return (
    <View style={styles.section}>
      <View style={styles.header}>
        <ThemedText type="heading" accessibilityRole="header" style={styles.title}>
          {title}
        </ThemedText>
        {action ? <View style={styles.action}>{action}</View> : null}
      </View>
      <Card>{children}</Card>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { gap: Spacing.two, marginTop: Spacing.two },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.two,
    paddingHorizontal: Spacing.one,
    minHeight: 32,
  },
  title: { flexShrink: 1 },
  action: { marginVertical: -Spacing.two, marginRight: -Spacing.two },
});
