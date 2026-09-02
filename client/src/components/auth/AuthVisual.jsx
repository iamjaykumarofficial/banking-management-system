import { ArrowUpRight, Wifi } from 'lucide-react';

const AuthVisual = ({ eyebrow, heading, copy, stats = [] }) => (
  <div className="auth-visual">
    <div className="auth-visual-glow auth-glow-a" />
    <div className="auth-visual-glow auth-glow-b" />

    <div className="auth-brand">
      <span className="auth-brand-mark">N</span>
      <span className="auth-brand-name">NexaBank</span>
    </div>

    <div className="auth-mock-card glow-hover">
      <div className="auth-mock-card-top">
        <Wifi size={18} />
        <span>VIRTUAL CARD</span>
      </div>
      <div className="auth-mock-balance">
        <span className="auth-mock-balance-label">Available balance</span>
        <span className="auth-mock-balance-value">₹1,84,320.50</span>
      </div>
      <div className="auth-mock-card-bottom">
        <span>•••• •••• •••• 8421</span>
        <span className="auth-mock-trend"><ArrowUpRight size={13} /> 12.4%</span>
      </div>
    </div>

    <div className="auth-visual-copy">
      <span className="auth-eyebrow">{eyebrow}</span>
      <h1>{heading}</h1>
      <p>{copy}</p>
    </div>

    {stats.length > 0 && (
      <div className="auth-stat-row">
        {stats.map(s => (
          <div className="auth-stat" key={s.label}>
            <span>{s.value}</span>
            <small>{s.label}</small>
          </div>
        ))}
      </div>
    )}
  </div>
);

export default AuthVisual;