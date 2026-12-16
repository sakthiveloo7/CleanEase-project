import { Link } from 'react-router-dom';
import usePageTitle from '../hooks/usePageTitle';

export default function NotFound() {
  usePageTitle('Page not found');
  return (
    <div className="container section">
      <h1>Page not found</h1>
      <p className="muted">This page does not exist.</p>
      <Link to="/" className="btn">Go home</Link>
    </div>
  );
}
