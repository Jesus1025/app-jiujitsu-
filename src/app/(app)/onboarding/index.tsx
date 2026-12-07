import { useQueryClient } from '@tanstack/react-query';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';

import { BrandHero } from '@/components/brand-hero';
import { Button } from '@/components/ui/button';
import { Screen } from '@/components/ui/screen';
import { Spacing } from '@/constants/theme';
import { useMyMemberships } from '@/features/academies/api';
import { PendingRequests } from '@/features/academies/onboarding';
import { useAuth } from '@/lib/auth';
import { supabase } from '@/lib/supabase';

export default function OnboardingScreen() {
  const { session } = useAuth();
  const queryClient = useQueryClient();
  const { refetch, isRefetching } = useMyMemberships();
  const firstName = (session?.user.user_metadata.full_name as string | undefined)?.split(' ')[0];

  async function handleSignOut() {
    await supabase.auth.signOut();
    queryClient.clear();
  }

  return (
    <Screen
      safeArea="bottom"
      refreshing={isRefetching}
      onRefresh={refetch}
      hero={
        <BrandHero
          title={firstName ? `Hola, ${firstName}` : 'Hola'}
          subtitle="Únete a tu academia con el código que te dio tu profesor, o crea la tuya si eres profesor."
        />
      }>
      <StatusBar style="light" />
      <View style={styles.spacer} />

      <PendingRequests base="onboarding" />

      <Button
        title="Unirme con un código"
        icon="enter-outline"
        size="lg"
        onPress={() => router.push('/onboarding/join')}
      />
      <Button
        title="Crear mi academia (soy profesor)"
        icon="add-circle-outline"
        variant="secondary"
        onPress={() => router.push('/onboarding/create-academy')}
      />

      <View style={styles.footer}>
        <Button title="Cerrar sesión" variant="ghost" onPress={handleSignOut} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  spacer: { height: Spacing.two },
  footer: { marginTop: 'auto' },
});
