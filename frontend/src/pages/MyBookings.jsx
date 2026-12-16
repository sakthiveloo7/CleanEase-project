import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ErrorBox, Loading } from '../components/State';
import { api } from '../api';
import useFetch from '../hooks/useFetch';
import usePageTitle from '../hooks/usePageTitle';
import { formatDate, money } from '../utils';

export default function MyBookings() {
  usePageTitle('My bookings');
  const location = useLocation();
  const { data: bookings, loading, error, reload } = useFetch('/bookings'); // GET /api/bookings (only mine)
  const [actionError, setActionError] = useState('');

  // Run an action (cancel or remove), then load the list again
  const run = async (question, path, options) => {
    if (!window.confirm(question)) return;
    setActionError('');
    try {
      await api(path, options);
      reload();
    } catch (err) {
      setActionError(err.message);
    }
  };

  const cancel = (id) => run('Cancel this booking?', `/bookings/${id}/cancel`, { method: 'PUT' });
  const remove = (id) => run('Remove this booking from the list?', `/bookings/${id}`, { method: 'DELETE' });

  return (
    <div className="container section">
      <h1>My bookings</h1>

      {location.state && location.state.justBooked && (
        <p className="success" role="status">Booking confirmed! You can see it below.</p>
      )}
      {actionError && <ErrorBox message={actionError} />}

      {loading ? (
        <Loading />
      ) : error ? (
        <ErrorBox message={error} onRetry={reload} />
      ) : bookings.length === 0 ? (
        <div className="empty">
          <p>You have no bookings yet.</p>
          <Link to="/services" className="btn">Browse services</Link>
        </div>
      ) : (
        <div className="list">
          {bookings.map((b) => (
            <article key={b._id} className="card booking">
              <div>
                <h3>{b.serviceName}</h3>
                <p className="muted">
                  {formatDate(b.date)} · {money(b.price)} · {b.name}, {b.phone}
                </p>
                {b.notes && <p className="muted">Notes: {b.notes}</p>}
              </div>
              <div className="booking-actions">
                <span className={b.status === 'Cancelled' ? 'badge grey' : 'badge green'}>{b.status}</span>
                {b.status === 'Booked' && <button className="btn btn-small btn-outline" onClick={() => cancel(b._id)}>Cancel</button>}
                <button className="btn btn-small btn-outline" onClick={() => remove(b._id)}>Remove</button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
