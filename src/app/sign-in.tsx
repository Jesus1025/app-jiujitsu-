import { Link } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { BrandHero } from '@/components/brand-hero';
import { ThemedText } from '@/components/themed-text';
import { Button } from '@/components/ui/button';
import { FormError } from '@/components/ui/form-error';
import { Screen } from '@/components/ui/screen';
import { TextField } from '@/components/ui/text-field';
import { Spacing } from '@/constants/theme';
import { fieldErrors, signInSchema } from '@/features/auth/schemas';
import { errorMessage } from '@/lib/errors';
import { supabase } from '@/lib/supabase';

export default function SignInScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSignIn() {
    const { data, errors } = fieldErrors(signInSchema, { email: email.trim(), password });
    setErrors(errors);
    setFormError(null);
    if (!data) return;

    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword(data);
    setLoading(false);
    // Si sale bien, el layout raíz detecta la sesión y cambia de pantalla solo.
    if (error) setFormError(errorMessage(error));
  }

  return (
    <Screen
      safeArea="bottom"
      hero={
        <BrandHero
          title="App Jiu-Jitsu"
          subtitle="Alumnos, clases, pagos y graduaciones de tu academia en un solo lugar."
        />
      }>
      <StatusBar style="light" />
      <View style={styles.form}>
        <ThemedText type="subtitle">Entrar</ThemedText>
        <TextField
          label="Correo"
          value={email}
          onChangeText={setEmail}
          error={errors.email}
          placeholder="tu@correo.cl"
          autoCapitalize="none"
          autoComplete="email"
          keyboardType="email-address"
          textContentType="emailAddress"
          returnKeyType="next"
        />
        <TextField
          label="Contraseña"
          value={password}
          onChangeText={setPassword}
          error={errors.password}
          secureTextEntry
          autoComplete="current-password"
          textContentType="password"
          returnKeyType="go"
          onSubmitEditing={handleSignIn}
        />
        <View style={styles.forgot}>
          <Link href="/forgot-password">
            <ThemedText type="linkPrimary">¿Olvidaste tu contraseña?</ThemedText>
          </Link>
        </View>
        <FormError message={formError} />
        <Button title="Entrar" size="lg" onPress={handleSignIn} loading={loading} />
      </View>

      <View style={styles.signUp}>
        <ThemedText type="small" themeColor="textSecondary">
          ¿Primera vez aquí?
        </ThemedText>
        <Link href="/sign-up">
          <ThemedText type="linkPrimary">Crear una cuenta</ThemedText>
        </Link>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  form: { gap: Spacing.three, marginTop: Spacing.three },
  forgot: { alignItems: 'flex-end', marginTop: -Spacing.two },
  signUp: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    marginTop: 'auto',
    paddingTop: Spacing.four,
  },
});
