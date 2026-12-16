import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Field from '../components/Field';
import { ErrorBox, Loading } from '../components/State';
import { api } from '../api';
import { useAuth } from '../context/AuthContext';
import useFetch from '../hooks/useFetch';
import usePageTitle from '../hooks/usePageTitle';
import { money, todayISO } from '../utils';

export default function Booking() {
  const { id } = useParams(); // the id in the address: /book/65f...
  const navigate = useNavigate();
  const { user } = useAuth();
  const { data: service, loading, error } = useFetch(`/services/${id}`); // GET /api/services/:id
  usePageTitle(service ? `Book ${service.name}` : 'Book');

  const [form, setForm] = useState({ name: user ? user.name : '', phone: '', date: '', notes: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [saving, setSaving] = useState(false);

  if (loading) return <div className="container section"><Loading /></div>;
  if (error || !service) {
    return (
      <div className="container section">
        <ErrorBox message={error || 'Service not found'} />
        <Link to="/services" className="btn">Back to services</Link>
      </div>
    );
  }

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // Quick check in the browser (the server checks again, because it must never trust the browser)
  const validate = () => {
    const found = {};
    if (form.name.trim().length < 2) found.name = 'Please enter your name.';
    if (!/^\d{10}$/.test(form.phone)) found.phone = 'Enter a 10 digit phone number.';
    if (!form.date) found.date = 'Please pick a date.';
    else if (form.date < todayISO()) found.date = 'Pick today or a future date.';
    return found;
  };

  const submit = async (e) => {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    setServerError('');
    if (Object.keys(found).length > 0) return; // stop if there are problems

    setSaving(true);
    try {
      // POST /api/bookings  (the server saves it in MongoDB)
      await api('/bookings', { method: 'POST', body: { serviceId: service._id, ...form } });
      navigate('/my-bookings', { state: { justBooked: true } });
    } catch (err) {
      // The server can say which field is wrong, for example "already booked on that date"
      if (err.field) setErrors({ [err.field]: err.message });
      else setServerError(err.message);
      setSaving(false);
    }
  };

  return (
    <div className="container section narrow">
      <Link to="/services" className="back">← Back to services</Link>
      <h1>Book {service.name}</h1>
      <p className="muted">{service.description} · {service.time} · <strong>{money(service.price)}</strong></p>

      {serverError && <ErrorBox message={serverError} />}

      <form className="card form" onSubmit={submit} noValidate>
        <Field label="Your name" name="name" value={form.name} onChange={change} error={errors.name} autoComplete="name" />
        <Field label="Phone number" name="phone" value={form.phone} onChange={change} error={errors.phone} inputMode="numeric" maxLength={10} autoComplete="tel" />
        <Field label="Service date" name="date" type="date" min={todayISO()} value={form.date} onChange={change} error={errors.date} />
        <Field label="Notes (optional)" name="notes" as="textarea" rows="3" value={form.notes} onChange={change} />
        <button className="btn" type="submit" disabled={saving}>{saving ? 'Saving…' : 'Confirm booking'}</button>
      </form>
    </div>
  );
}
