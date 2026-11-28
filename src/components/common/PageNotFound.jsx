import { Link } from 'react-router-dom';

function PageNotFound() {
  return (
    <div style={{ padding: '3rem 1rem', textAlign: 'center' }}>
      <h1>404 - Page Not Found</h1>
      <p style={{ margin: '0.75rem 0 1.5rem', color: 'var(--color-text-muted)' }}>
        The page you are looking for does not exist.
      </p>
      <Link to="/" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>
        Go back home
      </Link>
    </div>
  );
}

export default PageNotFound;
