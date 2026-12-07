import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import type { ComponentProps } from 'react';
import { type ColorValue, Platform } from 'react-native';

import { AcademyTitle } from '@/components/academy-logo';
import { FontFamily } from '@/constants/theme';
import { useAcademy } from '@/features/academies/active-academy';
import { useNotifications } from '@/features/community/api';
import { useScheme, useTheme } from '@/hooks/use-theme';
import { tapFeedback } from '@/lib/haptics';

type IconName = ComponentProps<typeof Ionicons>['name'];

/** Ícono relleno en la pestaña activa y de contorno en las demás. */
function icon(name: string) {
  return function TabIcon({ color, focused }: { color: ColorValue; focused: boolean }) {
    const glyph = (focused ? name : `${name}-outline`) as IconName;
    return <Ionicons name={glyph} color={color as string} size={24} />;
  };
}

/** Pestañas distintas para el staff (gestión) y para alumnos/apoderados. */
export default function TabsLayout() {
  const theme = useTheme();
  const scheme = useScheme();
  const { isStaff } = useAcademy();
  const { data: notifications } = useNotifications();
  const unread = (notifications ?? []).filter((n) => !n.read_at).length;
  const staffOnly = isStaff ? undefined : null;
  const memberOnly = isStaff ? null : undefined;

  return (
    <Tabs
      screenListeners={{ tabPress: () => tapFeedback() }}
      screenOptions={{
        tabBarActiveTintColor: theme.primary,
        tabBarInactiveTintColor: theme.textTertiary,
        tabBarLabelStyle: { fontFamily: FontFamily.semibold, fontSize: 11 },
        tabBarStyle: {
          backgroundColor: theme.backgroundElement,
          borderTopColor: theme.border,
          ...(Platform.OS === 'web' ? { height: 64, paddingTop: 6 } : null),
          boxShadow: scheme === 'light' ? '0px -6px 24px rgba(16, 23, 38, 0.06)' : undefined,
        },
        tabBarBadgeStyle: {
          backgroundColor: theme.danger,
          fontFamily: FontFamily.bold,
          fontSize: 11,
        },
        headerTitleAlign: 'left',
        headerShadowVisible: false,
        headerStyle: { backgroundColor: theme.background },
        headerTitleStyle: { fontFamily: FontFamily.display, fontSize: 28, color: theme.text },
        sceneStyle: { backgroundColor: theme.background },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Inicio',
          headerTitle: () => <AcademyTitle />,
          tabBarIcon: icon('home'),
        }}
      />
      <Tabs.Screen
        name="students"
        options={{ title: 'Alumnos', href: staffOnly, tabBarIcon: icon('people') }}
      />
      <Tabs.Screen
        name="classes"
        options={{ title: 'Clases', href: staffOnly, tabBarIcon: icon('calendar') }}
      />
      <Tabs.Screen
        name="progress"
        options={{ title: 'Progreso', href: memberOnly, tabBarIcon: icon('ribbon') }}
      />
      <Tabs.Screen
        name="calendar"
        options={{ title: 'Calendario', href: memberOnly, tabBarIcon: icon('calendar') }}
      />
      <Tabs.Screen name="payments" options={{ title: 'Pagos', tabBarIcon: icon('wallet') }} />
      <Tabs.Screen
        name="more"
        options={{
          title: 'Más',
          tabBarIcon: icon('grid'),
          tabBarBadge: unread ? unread : undefined,
        }}
      />
    </Tabs>
  );
}
