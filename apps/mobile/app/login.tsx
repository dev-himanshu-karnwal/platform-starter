import { SafeAreaView, StyleSheet } from 'react-native';
import { colors } from '@platform/theme';
import { LoginForm } from '@/features/auth/ui/login-form';

export default function LoginScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <LoginForm />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.neutral[50],
  },
});
