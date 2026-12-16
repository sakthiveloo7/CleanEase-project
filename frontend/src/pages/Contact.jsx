import { useState } from 'react';
import Field from '../components/Field';
import { ErrorBox } from '../components/State';
import { api } from '../api';
import usePageTitle from '../hooks/usePageTitle';

const EMPTY = { name: '', email: '', message: '' };

export default function Contact() {
  usePageTitle('Contact');
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [serverError, setServerError] = useState('');
  const [sending, setSending] = useState(false);

  const change = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setSent(false);
    setServerError('');
  };

  const submit = async (e) => {
    e.preventDefault();
    const found = {};
    if (form.name.trim().length < 2) found.name = 'Please enter your name.';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) found.email = 'Enter a valid email.';
    if (form.message.trim().length < 10) found.message = 'Write at least 10 characters.';
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setSending(true);
    try {
      await api('/contact', { method: 'POST', body: form });
      setSent(true);
      setForm(EMPTY);
    } catch (error) {
      setServerError(error.message);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="container section narrow">
      <h1>Contact us</h1>
      <p className="muted">Questions about a service? Send us a message.</p>

      {sent && <p className="success" role="status">Thank you. Your message has been received.</p>}
      {serverError && <ErrorBox message={serverError} />}

      <form className="card form" onSubmit={submit} noValidate>
        <Field label="Name" name="name" value={form.name} onChange={change} error={errors.name} autoComplete="name" />
        <Field label="Email" name="email" type="email" value={form.email} onChange={change} error={errors.email} autoComplete="email" />
        <Field label="Message" name="message" as="textarea" rows="4" value={form.message} onChange={change} error={errors.message} />
        <button className="btn" type="submit" disabled={sending}>{sending ? 'Sending…' : 'Send message'}</button>
      </form>
    </div>
  );
}
