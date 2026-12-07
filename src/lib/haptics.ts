import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

/** Vibración corta al tocar (solo en teléfonos; en la web no hace nada). */
export function tapFeedback(strength: 'light' | 'medium' = 'light') {
  if (Platform.OS === 'web') return;
  Haptics.impactAsync(
    strength === 'medium' ? Haptics.ImpactFeedbackStyle.Medium : Haptics.ImpactFeedbackStyle.Light,
  ).catch(() => {});
}

/** Vibración de confirmación (acción completada). */
export function successFeedback() {
  if (Platform.OS === 'web') return;
  Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
}
