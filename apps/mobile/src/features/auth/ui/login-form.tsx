import { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '@platform/ui-mobile';
import { useLogin } from '@platform/hooks';
import { loginSchema, formatZodErrors } from '@platform/validation';
import { colors } from '@platform/theme';
import { useApiClient } from '@/shared/providers/providers';
import { useAuth } from '@/shared/providers/auth-provider';

export function LoginForm() {
  const router = useRouter();
  const client = useApiClient();
  const { setAuth } = useAuth();
  const login = useLogin(client);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [rootError, setRootError] = useState<string | null>(null);

  const handleSubmit = async () => {
    setFieldErrors({});
    setRootError(null);

    const parsed = loginSchema.safeParse({ email, password });
    if (!parsed.success) {
      const errors = formatZodErrors(parsed.error);
      setFieldErrors(
        Object.fromEntries(errors.map((e: { field: string; message: string }) => [e.field, e.message])),
      );
      return;
    }

    try {
      const result = await login.mutateAsync(parsed.data);
      await setAuth({
        user: result.user,
        accessToken: result.tokens.accessToken,
        refreshToken: result.tokens.refreshToken,
      });
      router.replace('/home');
    } catch {
      setRootError('Invalid email or password');
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <View style={styles.card}>
        <Text style={styles.title}>Sign in</Text>

        <View style={styles.field}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            autoCapitalize="none"
            autoComplete="email"
            keyboardType="email-address"
            placeholder="you@example.com"
            placeholderTextColor={colors.neutral[400]}
            style={styles.input}
            value={email}
            onChangeText={setEmail}
          />
          {fieldErrors.email ? <Text style={styles.error}>{fieldErrors.email}</Text> : null}
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Password</Text>
          <TextInput
            secureTextEntry
            autoComplete="password"
            placeholder="••••••••"
            placeholderTextColor={colors.neutral[400]}
            style={styles.input}
            value={password}
            onChangeText={setPassword}
          />
          {fieldErrors.password ? <Text style={styles.error}>{fieldErrors.password}</Text> : null}
        </View>

        {rootError ? <Text style={styles.error}>{rootError}</Text> : null}

        <Button
          title={login.isPending ? 'Signing in...' : 'Sign in'}
          disabled={login.isPending}
          onPress={() => void handleSubmit()}
          style={styles.button}
        />

        {login.isPending ? <ActivityIndicator style={styles.spinner} color={colors.primary[600]} /> : null}
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    backgroundColor: colors.neutral[50],
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 24,
    borderWidth: 1,
    borderColor: colors.neutral[200],
    gap: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.neutral[900],
    marginBottom: 4,
  },
  field: {
    gap: 6,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.neutral[700],
  },
  input: {
    borderWidth: 1,
    borderColor: colors.neutral[300],
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    color: colors.neutral[900],
    backgroundColor: '#ffffff',
  },
  error: {
    fontSize: 13,
    color: '#dc2626',
  },
  button: {
    marginTop: 4,
  },
  spinner: {
    marginTop: 8,
  },
});
