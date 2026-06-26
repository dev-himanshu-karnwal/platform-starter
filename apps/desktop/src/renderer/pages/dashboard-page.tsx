import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUsers } from '@platform/hooks';
import { Button } from '@platform/ui-web';
import { useAuth } from '@/shared/providers/auth-provider';
import { useApiClient } from '@/shared/providers/providers';

export function DashboardPage() {
  const navigate = useNavigate();
  const { isAuthenticated, user, logout } = useAuth();
  const client = useApiClient();
  const { data: users, isLoading, error } = useUsers(client, { page: 1, limit: 10 }, { enabled: isAuthenticated });
  const [appVersion, setAppVersion] = useState<string | null>(null);

  useEffect(() => {
    void window.desktop.getVersion().then(setAppVersion);
  }, []);

  const handleLogout = () => {
    logout();
    void navigate('/login');
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-neutral-50">
      <header className="border-b border-neutral-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
          <div>
            <h1 className="text-xl font-semibold">Dashboard</h1>
            {appVersion && <p className="text-xs text-neutral-500">Desktop v{appVersion}</p>}
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-neutral-600">{user?.email}</span>
            <Button variant="outline" onClick={handleLogout}>
              Logout
            </Button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-8">
        <h2 className="mb-4 text-lg font-medium">Welcome, {user?.name}</h2>
        {isLoading && <p className="text-neutral-500">Loading users...</p>}
        {error && <p className="text-red-600">Failed to load users. You may need admin permissions.</p>}
        {users && (
          <div className="overflow-hidden rounded-lg border border-neutral-200 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-neutral-200 bg-neutral-50">
                <tr>
                  <th className="px-4 py-3 font-medium">Name</th>
                  <th className="px-4 py-3 font-medium">Email</th>
                  <th className="px-4 py-3 font-medium">Role</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id} className="border-b border-neutral-100">
                    <td className="px-4 py-3">{u.name}</td>
                    <td className="px-4 py-3">{u.email}</td>
                    <td className="px-4 py-3">{u.role}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}
