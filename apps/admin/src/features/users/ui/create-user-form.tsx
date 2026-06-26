'use client';

import { useForm } from 'react-hook-form';
import { ROLES } from '@platform/constants';
import { Button, Input, Label } from '@platform/ui-web';
import {
  createUserFormResolver,
  getCreateUserFormDefaults,
  type CreateUserFormValues,
} from '@platform/forms';
import { useCreateUser } from '@platform/hooks';
import { useApiClient } from '@/shared/providers/providers';

const ROLE_OPTIONS = [
  { value: ROLES.USER, label: 'User' },
  { value: ROLES.ADMIN, label: 'Admin' },
  { value: ROLES.SUPER_ADMIN, label: 'Super Admin' },
] as const;

const selectClassName =
  'flex h-10 w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 disabled:cursor-not-allowed disabled:opacity-50';

export function CreateUserForm() {
  const client = useApiClient();
  const createUser = useCreateUser(client);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<CreateUserFormValues>({
    resolver: createUserFormResolver,
    defaultValues: getCreateUserFormDefaults(),
  });

  const onSubmit = handleSubmit(async (data) => {
    try {
      await createUser.mutateAsync(data);
      reset(getCreateUserFormDefaults());
    } catch {
      setError('root', { message: 'Failed to create user. The email may already be in use.' });
    }
  });

  return (
    <section className="rounded-lg border border-neutral-200 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-neutral-900">Create user</h2>
      <p className="mt-1 text-sm text-neutral-500">Add a new user to the platform.</p>

      <form onSubmit={onSubmit} className="mt-6 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input id="name" autoComplete="name" {...register('name')} />
            {errors.name && <p className="text-sm text-red-600">{errors.name.message}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" autoComplete="email" {...register('email')} />
            {errors.email && <p className="text-sm text-red-600">{errors.email.message}</p>}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" autoComplete="new-password" {...register('password')} />
            {errors.password && <p className="text-sm text-red-600">{errors.password.message}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="role">Role</Label>
            <select id="role" className={selectClassName} {...register('role')}>
              {ROLE_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            {errors.role && <p className="text-sm text-red-600">{errors.role.message}</p>}
          </div>
        </div>

        {errors.root && <p className="text-sm text-red-600">{errors.root.message}</p>}

        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Creating...' : 'Create user'}
        </Button>
      </form>
    </section>
  );
}
