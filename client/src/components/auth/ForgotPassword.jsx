import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft, CheckCircle } from 'lucide-react';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email) {
      setError('Please enter your email address');
      return;
    }

    setError('');
    // TODO: यहाँ अपना API call जोड़ें (forgot-password endpoint)
    // example: dispatch(forgotPassword(email))

    setSubmitted(true);
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--slate-50)',
      padding: '2rem'
    }}>
      <div className="card card-pad" style={{ maxWidth: 400, width: '100%' }}>
        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <div style={{
            width: 56, height: 56, margin: '0 auto 1rem',
            background: 'linear-gradient(135deg,var(--navy-600),var(--gold-500))',
            borderRadius: 14, display: 'grid', placeItems: 'center', color: 'white'
          }}>
            <Mail size={24} />
          </div>
          <h2 style={{ color: 'var(--navy-900)' }}>Forgot Password?</h2>
          <p style={{ color: 'var(--slate-500)', fontSize: '.9rem', marginTop: '.5rem' }}>
            Enter your email and we'll send you a link to reset your password.
          </p>
        </div>

        {submitted ? (
          <div style={{ textAlign: 'center', padding: '1rem 0' }}>
            <CheckCircle size={40} color="#34d399" style={{ marginBottom: '1rem' }} />
            <p style={{ color: 'var(--navy-900)', fontWeight: 600, marginBottom: '.5rem' }}>
              Check your email
            </p>
            <p style={{ color: 'var(--slate-500)', fontSize: '.9rem' }}>
              We've sent a password reset link to <strong>{email}</strong>
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '.4rem', fontSize: '.85rem', fontWeight: 600, color: 'var(--navy-900)' }}>
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="input"
                style={{ width: '100%' }}
              />
            </div>

            {error && (
              <p style={{ color: '#dc2626', fontSize: '.85rem', marginBottom: '1rem' }}>
                {error}
              </p>
            )}

            <button type="submit" className="btn btn-primary btn-full">
              Send Reset Link
            </button>
          </form>
        )}

        <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
          <Link to="/login" style={{ display: 'inline-flex', alignItems: 'center', gap: '.4rem', color: 'var(--navy-600)', fontSize: '.875rem', fontWeight: 600 }}>
            <ArrowLeft size={14} /> Back to Login
          </Link>
        </div>
      </div>
    </div>
  );
}