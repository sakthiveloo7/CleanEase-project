import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Field from '../components/Field';
import { ErrorBox } from '../components/State';
import { api } from '../api';
import { useAuth } from '../context/AuthContext';
import usePageTitle from '../hooks/usePageTitle';

export default function Login() {
  usePageTitle('Log in');
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      const data = await api('/auth/login', { method: 'POST', body: form }); // POST /api/auth/login
      login(data); // saves the token
      navigate((location.state && location.state.from) || '/services', { replace: true });
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  };

  return (
    <div className="container section narrow">
      <h1>Log in</h1>
      {error && <ErrorBox message={error} />}
      <form className="card form" onSubmit={submit}>
        <Field label="Email" name="email" type="email" value={form.email} onChange={change} autoComplete="email" required />
        <Field label="Password" name="password" type="password" value={form.password} onChange={change} autoComplete="current-password" required />
        <button className="btn" type="submit" disabled={saving}>{saving ? 'Logging in…' : 'Log in'}</button>
      </form>
      <p className="muted">New here? <Link to="/register">Create an account</Link></p>
    </div>
  );
}
