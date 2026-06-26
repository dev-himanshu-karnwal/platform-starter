'use client';

import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { Button, Input, Label } from '@platform/ui-web';
import { loginFormResolver, type LoginFormValues } from '@platform/forms';
import { useLogin } from '@platform/hooks';
import { useApiClient } from '@/shared/providers/providers';
import { useAuth } from '@/shared/providers/auth-provider';

export function LoginForm() {
  const router = useRouter();
  const client = useApiClient();
  const { setAuth } = useAuth();
  const login = useLogin(client);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<LoginFormValues>({
    resolver: loginFormResolver,
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = handleSubmit(async (data) => {
    try {
      const result = await login.mutateAsync(data);
      setAuth({
        user: result.user,
        accessToken: result.tokens.accessToken,
        refreshToken: result.tokens.refreshToken,
      });
      router.push('/users');
    } catch {
      setError('root', { message: 'Invalid email or password' });
    }
  });

  return (
    <form
      onSubmit={onSubmit}
      className="mx-auto w-full max-w-md space-y-4 rounded-lg border border-neutral-200 bg-white p-8 shadow-sm"
    >
      <div>
        <p className="text-xs font-medium uppercase tracking-wide text-primary-600">
          Platform Admin
        </p>
        <h1 className="mt-1 text-2xl font-bold text-neutral-900">Sign in</h1>
        <p className="mt-1 text-sm text-neutral-500">
          Sign in with an admin account to manage users.
        </p>
      </div>
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" autoComplete="email" {...register('email')} />
        {errors.email && <p className="text-sm text-red-600">{errors.email.message}</p>}
      </div>
      <div className="space-y-2">
        <Label htmlFor="password">Password</Label>
        <Input id="password" type="password" autoComplete="current-password" {...register('password')} />
        {errors.password && <p className="text-sm text-red-600">{errors.password.message}</p>}
      </div>
      {errors.root && <p className="text-sm text-red-600">{errors.root.message}</p>}
      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? 'Signing in...' : 'Sign in'}
      </Button>
    </form>
  );
}
