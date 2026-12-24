import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { errorText } from '../services/api';

export default function AuthPage({ mode }) {
  const isRegister = mode === 'register';
  const { signIn } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true); setError('');
    try { await signIn(mode, form); }
    catch (err) { setError(errorText(err)); setBusy(false); }
  };

  return (
    <form className="card auth" onSubmit={submit}>
      <h1>DayWise</h1>
      <p>Plan smarter. Stay organized. Get things done.</p>
      {isRegister && <label>Name<input name="name" value={form.name} onChange={change} required /></label>}
      <label>Email<input name="email" type="email" value={form.email} onChange={change} required /></label>
      <label>Password<input name="password" type="password" minLength={isRegister ? 8 : 1} value={form.password} onChange={change} required /></label>
      {error && <p className="error">{error}</p>}
      <button disabled={busy}>{isRegister ? 'Create account' : 'Log in'}</button>
      <Link to={isRegister ? '/login' : '/register'}>{isRegister ? 'I already have an account' : 'Create a new account'}</Link>
    </form>
  );
}
