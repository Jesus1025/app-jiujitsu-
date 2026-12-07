import { Stack } from 'expo-router';

import { useStackScreenOptions } from '@/hooks/use-navigation-style';

export default function AcademyLayout() {
  const screenOptions = useStackScreenOptions();
  return (
    <Stack screenOptions={screenOptions}>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    </Stack>
  );
}
