import { useState } from 'react';
import ServiceCard from '../components/ServiceCard';
import { ErrorBox, Loading } from '../components/State';
import { TIMES } from '../config';
import useFetch from '../hooks/useFetch';
import usePageTitle from '../hooks/usePageTitle';

export default function Services() {
  usePageTitle('Services');
  const { data, loading, error, reload } = useFetch('/services'); // GET /api/services

  // The things the user can change. When they change, React draws the page again.
  const [search, setSearch] = useState('');
  const [time, setTime] = useState('All');
  const [sort, setSort] = useState('');

  const services = data || [];

  // 1) filter by time and search text
  const text = search.trim().toLowerCase();
  const list = services
    .filter((s) => time === 'All' || s.time === time)
    .filter((s) => s.name.toLowerCase().includes(text) || s.description.toLowerCase().includes(text));

  // 2) sort by price (copy the list first, so we do not change the original)
  const sorted = [...list];
  if (sort === 'low') sorted.sort((a, b) => a.price - b.price);
  if (sort === 'high') sorted.sort((a, b) => b.price - a.price);

  return (
    <div className="container section">
      <h1>Cleaning services</h1>
      <p className="muted">Choose a service and book it in a minute.</p>

      <div className="toolbar">
        <label className="field grow">
          <span className="sr-only">Search services</span>
          <input type="search" placeholder="Search services" value={search} onChange={(e) => setSearch(e.target.value)} />
        </label>
        <label className="field">
          <span className="sr-only">Sort by price</span>
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="">Sort by price</option>
            <option value="low">Low to high</option>
            <option value="high">High to low</option>
          </select>
        </label>
      </div>

      <div className="chips" role="group" aria-label="Filter by time of day">
        {['All', ...TIMES].map((t) => (
          <button key={t} className={time === t ? 'chip active' : 'chip'} onClick={() => setTime(t)} aria-pressed={time === t}>
            {t}
          </button>
        ))}
      </div>

      {loading ? (
        <Loading />
      ) : error ? (
        <ErrorBox message={error} onRetry={reload} />
      ) : (
        <>
          <p className="muted" aria-live="polite">Showing {sorted.length} of {services.length} services</p>
          {sorted.length === 0 ? (
            <p className="empty">No services found. Try another search.</p>
          ) : (
            <div className="grid">
              {sorted.map((s) => (
                <ServiceCard key={s._id} service={s} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
