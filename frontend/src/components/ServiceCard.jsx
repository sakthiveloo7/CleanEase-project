import { Link } from 'react-router-dom';
import { money } from '../utils';

// One card. The parent gives it a "service" through props.
export default function ServiceCard({ service }) {
  return (
    <article className="card service-card">
      <div className="service-icon" aria-hidden="true">{service.icon}</div>
      <h3>{service.name}</h3>
      <span className="badge">{service.time}</span>
      <p className="muted">{service.description}</p>
      <div className="service-footer">
        <strong>{money(service.price)}</strong>
        <Link to={`/book/${service._id}`} className="btn btn-small">Book now</Link>
      </div>
    </article>
  );
}
