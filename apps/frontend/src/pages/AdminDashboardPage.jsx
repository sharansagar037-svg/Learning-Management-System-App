import { useEffect, useState } from 'react';
import api from '../api/axios';

export default function AdminDashboardPage() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    api.get('/users').then((res) => setUsers(res.data.data)).catch(() => setUsers([]));
  }, []);

  return (
    <main className="container-app py-8">
      <h1 className="mb-2 text-3xl font-bold">Admin Dashboard</h1>
      <p className="mb-4 text-sm text-slate-600">Platform-level visibility into registered users.</p>
      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <h2 className="mb-3 text-lg font-semibold">Users</h2>
        <div className="space-y-2">
          {users.map((user) => (
            <div key={user.id} className="flex items-center justify-between rounded-md border border-slate-200 p-2.5 text-sm">
              <span>{user.name} ({user.email})</span>
              <span className="rounded bg-slate-100 px-2 py-1">{user.role}</span>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
