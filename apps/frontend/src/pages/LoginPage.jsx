import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    try {
      await login(form);
      navigate('/courses');
    } catch (err) {
      setError(err.response?.data?.error?.message || 'Login failed');
    }
  }

  return (
    <main className="container-app py-12">
      <form onSubmit={handleSubmit} className="mx-auto max-w-md space-y-4 rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
        <h2 className="text-3xl font-bold">Log in to your account</h2>
        <input className="w-full rounded-md border border-slate-300 p-3 text-sm" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input type="password" className="w-full rounded-md border border-slate-300 p-3 text-sm" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button className="w-full rounded-md bg-brand p-3 font-semibold text-white hover:bg-brandDark">Login</button>
        <p className="text-sm">No account? <Link to="/signup" className="font-semibold text-brand">Signup</Link></p>
      </form>
    </main>
  );
}
