'use client';

import type { UserResponseDto } from '@platform/contracts';
import { Button } from '@platform/ui-web';
import { useDeleteUser } from '@platform/hooks';
import { useApiClient } from '@/shared/providers/providers';

interface UsersTableProps {
  users: UserResponseDto[];
  isLoading: boolean;
  error: unknown;
}

function formatRole(role: string): string {
  return role
    .split('_')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

function formatDate(iso: string): string {
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(iso));
}

export function UsersTable({ users, isLoading, error }: UsersTableProps) {
  const client = useApiClient();
  const deleteUser = useDeleteUser(client);

  const handleDelete = async (user: UserResponseDto) => {
    const confirmed = window.confirm(`Delete ${user.name} (${user.email})? This cannot be undone.`);
    if (!confirmed) return;

    try {
      await deleteUser.mutateAsync(user.id);
    } catch {
      window.alert('Failed to delete user. You may not have permission.');
    }
  };

  return (
    <section className="rounded-lg border border-neutral-200 bg-white shadow-sm">
      <div className="border-b border-neutral-200 px-6 py-4">
        <h2 className="text-lg font-semibold text-neutral-900">Users</h2>
        <p className="mt-1 text-sm text-neutral-500">
          {isLoading ? 'Loading users...' : `${users.length} user${users.length === 1 ? '' : 's'} loaded`}
        </p>
      </div>

      {error != null ? (
        <div className="border-b border-red-100 bg-red-50 px-6 py-4 text-sm text-red-700">
          Failed to load users. You may need admin permissions.
        </div>
      ) : null}

      {isLoading ? (
        <div className="px-6 py-12 text-center text-sm text-neutral-500">Loading users...</div>
      ) : users.length === 0 ? (
        <div className="px-6 py-12 text-center text-sm text-neutral-500">
          No users found. Create the first user above.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-neutral-200 bg-neutral-50">
              <tr>
                <th className="px-6 py-3 font-medium text-neutral-700">Name</th>
                <th className="px-6 py-3 font-medium text-neutral-700">Email</th>
                <th className="px-6 py-3 font-medium text-neutral-700">Role</th>
                <th className="px-6 py-3 font-medium text-neutral-700">Status</th>
                <th className="px-6 py-3 font-medium text-neutral-700">Created</th>
                <th className="px-6 py-3 font-medium text-neutral-700">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} className="border-b border-neutral-100 last:border-b-0">
                  <td className="px-6 py-4 font-medium text-neutral-900">{user.name}</td>
                  <td className="px-6 py-4 text-neutral-600">{user.email}</td>
                  <td className="px-6 py-4">
                    <span className="inline-flex rounded-full bg-neutral-100 px-2.5 py-0.5 text-xs font-medium text-neutral-700">
                      {formatRole(user.role)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={
                        user.isActive
                          ? 'inline-flex rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800'
                          : 'inline-flex rounded-full bg-neutral-100 px-2.5 py-0.5 text-xs font-medium text-neutral-600'
                      }
                    >
                      {user.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-neutral-500">{formatDate(user.createdAt)}</td>
                  <td className="px-6 py-4 text-right">
                    <Button
                      variant="destructive"
                      size="sm"
                      disabled={deleteUser.isPending && deleteUser.variables === user.id}
                      onClick={() => void handleDelete(user)}
                    >
                      Delete
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
