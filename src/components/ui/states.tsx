import { Ionicons } from '@expo/vector-icons';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Button } from '@/components/ui/button';
import type { IconName } from '@/components/ui/icon-tile';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { errorMessage } from '@/lib/errors';

export function LoadingState() {
  const theme = useTheme();
  return (
    <View style={styles.center}>
      <ActivityIndicator color={theme.primary} />
    </View>
  );
}

export function ErrorState({ error, onRetry }: { error: unknown; onRetry?: () => void }) {
  const theme = useTheme();
  return (
    <View style={styles.center}>
      <Ionicons name="cloud-offline-outline" size={32} color={theme.textTertiary} />
      <ThemedText style={styles.text}>{errorMessage(error)}</ThemedText>
      {onRetry ? (
        <Button title="Reintentar" variant="secondary" icon="refresh" onPress={onRetry} />
      ) : null}
    </View>
  );
}

/** Mensaje cuando una lista está vacía, con un ícono opcional encima. */
export function EmptyState({ message, icon }: { message: string; icon?: IconName }) {
  const theme = useTheme();
  return (
    <View style={styles.empty}>
      {icon ? <Ionicons name={icon} size={28} color={theme.textTertiary} /> : null}
      <ThemedText type="small" themeColor="textSecondary" style={styles.text}>
        {message}
      </ThemedText>
    </View>
  );
}

/** Muestra carga o error de una consulta; si todo está bien, devuelve null. */
export function QueryState({
  isLoading,
  error,
  onRetry,
}: {
  isLoading: boolean;
  error: unknown;
  onRetry?: () => void;
}) {
  if (isLoading) return <LoadingState />;
  if (error) return <ErrorState error={error} onRetry={onRetry} />;
  return null;
}

const styles = StyleSheet.create({
  center: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.three,
    padding: Spacing.four,
  },
  empty: { alignItems: 'center', gap: Spacing.two, paddingVertical: Spacing.two },
  text: { textAlign: 'center' },
});
