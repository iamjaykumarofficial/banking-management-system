import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'var(--slate-50)', textAlign: 'center', padding: '2rem' }}>
      <div style={{ fontSize: '5rem', marginBottom: '1rem' }}>🏦</div>
      <h1 style={{ fontSize: '6rem', fontWeight: 900, color: 'var(--slate-200)', lineHeight: 1 }}>404</h1>
      <h2 style={{ color: 'var(--navy-900)', margin: '1rem 0 .5rem' }}>Page Not Found</h2>
      <p style={{ color: 'var(--slate-500)', marginBottom: '2rem', maxWidth: 360 }}>
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link to="/dashboard" className="btn btn-primary btn-lg">
        <ArrowRight size={18} /> Back to Dashboard
      </Link>
    </div>
  );
}