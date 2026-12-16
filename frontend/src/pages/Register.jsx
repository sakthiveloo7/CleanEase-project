import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Field from '../components/Field';
import { ErrorBox } from '../components/State';
import { api } from '../api';
import { useAuth } from '../context/AuthContext';
import usePageTitle from '../hooks/usePageTitle';

export default function Register() {
  usePageTitle('Register');
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [saving, setSaving] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    const found = {};
    if (form.name.trim().length < 2) found.name = 'Please enter your name.';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) found.email = 'Enter a valid email.';
    if (form.password.length < 6) found.password = 'Use 6 or more characters.';
    setErrors(found);
    setServerError('');
    if (Object.keys(found).length > 0) return;

    setSaving(true);
    try {
      const data = await api('/auth/register', { method: 'POST', body: form }); // POST /api/auth/register
      login(data); // the server also logs us in
      navigate('/services', { replace: true });
    } catch (err) {
      setServerError(err.message);
      setSaving(false);
    }
  };

  return (
    <div className="container section narrow">
      <h1>Create account</h1>
      {serverError && <ErrorBox message={serverError} />}
      <form className="card form" onSubmit={submit} noValidate>
        <Field label="Your name" name="name" value={form.name} onChange={change} error={errors.name} autoComplete="name" />
        <Field label="Email" name="email" type="email" value={form.email} onChange={change} error={errors.email} autoComplete="email" />
        <Field label="Password" name="password" type="password" value={form.password} onChange={change} error={errors.password} autoComplete="new-password" />
        <button className="btn" type="submit" disabled={saving}>{saving ? 'Creating…' : 'Register'}</button>
      </form>
      <p className="muted">Already have an account? <Link to="/login">Log in</Link></p>
    </div>
  );
}
