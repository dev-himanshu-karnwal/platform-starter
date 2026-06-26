'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useUsers } from '@platform/hooks';
import { useAuth } from '@/shared/providers/auth-provider';
import { useApiClient } from '@/shared/providers/providers';
import { AdminShell } from '@/shared/ui/admin-shell';
import { CreateUserForm } from '@/features/users/ui/create-user-form';
import { UsersTable } from '@/features/users/ui/users-table';

export default function UsersPage() {
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const client = useApiClient();
  const { data: users, isLoading, error } = useUsers(
    client,
    { page: 1, limit: 50 },
    { enabled: isAuthenticated },
  );

  useEffect(() => {
    if (!isAuthenticated) router.push('/login');
  }, [isAuthenticated, router]);

  if (!isAuthenticated) return null;

  return (
    <AdminShell title="User Management">
      <div className="space-y-8">
        <CreateUserForm />
        <UsersTable users={users ?? []} isLoading={isLoading} error={error} />
      </div>
    </AdminShell>
  );
}
