import { Link } from 'react-router-dom';
import ServiceCard from '../components/ServiceCard';
import { ErrorBox, Loading } from '../components/State';
import useFetch from '../hooks/useFetch';
import usePageTitle from '../hooks/usePageTitle';

const STEPS = [
  { title: 'Choose a service', text: 'Search and filter services by time of day and price.' },
  { title: 'Pick your date', text: 'Log in, select a day and enter your details.' },
  { title: 'Relax', text: 'See your booking in My bookings. You can cancel any time.' },
];

export default function Home() {
  usePageTitle('');
  const { data: services, loading, error, reload } = useFetch('/services');

  return (
    <>
      <section className="container hero">
        <div>
          <h1>A clean home, booked in a minute.</h1>
          <p className="lead">Choose a service, pick a date and book. All your bookings stay in one place.</p>
          <div className="row">
            <Link to="/services" className="btn">Browse services</Link>
            <Link to="/contact" className="btn btn-outline">Contact us</Link>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">🧹</div>
      </section>

      <section className="container section">
        <h2>Featured services</h2>
        {loading ? (
          <Loading />
        ) : error ? (
          <ErrorBox message={error} onRetry={reload} />
        ) : (
          <div className="grid">
            {services.slice(0, 3).map((s) => (
              <ServiceCard key={s._id} service={s} />
            ))}
          </div>
        )}
      </section>

      <section className="container section">
        <h2>Booking takes three steps</h2>
        <ol className="steps">
          {STEPS.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p className="muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
