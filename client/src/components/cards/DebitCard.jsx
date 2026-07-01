import { useState } from 'react';
import { Eye, EyeOff, Lock, Unlock, MoreVertical } from 'lucide-react';
import toast from 'react-hot-toast';

const fmt = (n) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(n);

export default function DebitCard({ card, onFreeze, onUnfreeze }) {
  const [showDetails, setShowDetails] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const copy = (text, label) => {
    navigator.clipboard.writeText(text);
    toast.success(`${label} copied!`);
    setMenuOpen(false);
  };

  const masked = showDetails
    ? card?.cardNumber || '4111 1111 1111 1111'
    : `•••• •••• •••• ${(card?.cardNumber || '').slice(-4) || '4291'}`;

  const isFrozen = card?.status === 'frozen';

  return (
    <div style={{ position: 'relative' }}>
      {/* Card Visual */}
      <div
        className="bank-card"
        style={{
          background: isFrozen
            ? 'linear-gradient(135deg, #374151, #6b7280)'
            : 'linear-gradient(135deg, var(--navy-800) 0%, var(--navy-600) 60%, var(--navy-500) 100%)',
          transition: 'background .4s',
          filter: isFrozen ? 'grayscale(.6)' : 'none',
        }}
      >
        {isFrozen && (
          <div style={{
            position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: 'rgba(0,0,0,.35)', borderRadius: 'var(--radius-xl)', zIndex: 2,
          }}>
            <div style={{ textAlign: 'center', color: 'white' }}>
              <Lock size={32} style={{ margin: '0 auto .4rem' }} />
              <div style={{ fontWeight: 700, fontSize: '.9rem' }}>Card Frozen</div>
            </div>
          </div>
        )}

        {/* Top row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <div>
            <div style={{ color: 'rgba(255,255,255,.55)', fontSize: '.6rem', textTransform: 'uppercase', letterSpacing: '.1em' }}>Debit Card</div>
            <div style={{ color: 'white', fontWeight: 800, fontSize: '1rem' }}>NovaBanc</div>
          </div>
          <div style={{ display: 'flex', gap: '.5rem', alignItems: 'center' }}>
            <button
              onClick={() => setShowDetails(s => !s)}
              style={{ background: 'rgba(255,255,255,.15)', border: 'none', borderRadius: 8, padding: '.3rem .5rem', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '.3rem', fontSize: '.72rem' }}
            >
              {showDetails ? <EyeOff size={13} /> : <Eye size={13} />}
            </button>
          </div>
        </div>

        <div className="bank-card-chip" />

        <div style={{ fontSize: '1.05rem', letterSpacing: '.18em', fontWeight: 600, color: 'rgba(255,255,255,.9)', marginBottom: '1.25rem' }}>
          {masked}
        </div>

        <div className="bank-card-footer">
          <div>
            <div className="bank-card-label">Card Holder</div>
            <div className="bank-card-value">{card?.userId?.name || 'Account Holder'}</div>
          </div>
          <div>
            <div className="bank-card-label">Expires</div>
            <div className="bank-card-value">{card?.expiryDate || '12/28'}</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div className="bank-card-label">CVV</div>
            <div className="bank-card-value">{showDetails ? (card?.cvv || '***') : '•••'}</div>
          </div>
        </div>

        <div className="bank-card-network">NOVA</div>
      </div>

      {/* Controls */}
      <div style={{ display: 'flex', gap: '.75rem', marginTop: '1rem' }}>
        <button
          className={`btn btn-sm ${isFrozen ? 'btn-primary' : 'btn-outline'}`}
          style={{ flex: 1 }}
          onClick={() => isFrozen ? onUnfreeze?.(card) : onFreeze?.(card)}
        >
          {isFrozen ? <><Unlock size={14} /> Unfreeze Card</> : <><Lock size={14} /> Freeze Card</>}
        </button>
        <div style={{ position: 'relative' }}>
          <button
            className="btn btn-outline btn-sm"
            onClick={() => setMenuOpen(m => !m)}
          >
            <MoreVertical size={14} />
          </button>
          {menuOpen && (
            <div style={{
              position: 'absolute', bottom: '110%', right: 0, background: 'white',
              border: '1px solid var(--slate-200)', borderRadius: 'var(--radius-md)',
              boxShadow: 'var(--shadow-modal)', minWidth: 180, zIndex: 10, overflow: 'hidden',
            }}>
              {[
                { label: 'Copy Card Number', action: () => copy(card?.cardNumber, 'Card number') },
                { label: 'Copy CVV',         action: () => copy(card?.cvv, 'CVV') },
                { label: 'View PIN',         action: () => toast('PIN: Contact branch', { icon: '🔐' }) },
              ].map(({ label, action }) => (
                <button
                  key={label}
                  onClick={action}
                  style={{ display: 'block', width: '100%', textAlign: 'left', padding: '.65rem 1rem', fontSize: '.825rem', color: 'var(--slate-700)', background: 'none', border: 'none', cursor: 'pointer', transition: 'background .15s' }}
                  onMouseOver={e => e.currentTarget.style.background = 'var(--slate-50)'}
                  onMouseOut={e => e.currentTarget.style.background = 'none'}
                >
                  {label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Card Info */}
      <div className="card card-pad" style={{ marginTop: '1rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: '1rem' }}>
          {[
            { label: 'Daily Limit',      value: fmt(card?.dailyLimit || 50000) },
            { label: 'Monthly Limit',    value: fmt(card?.monthlyLimit || 300000) },
            { label: 'Transactions Today', value: card?.txnToday ?? 0 },
            { label: 'Status',           value: card?.status || 'Active' },
          ].map(({ label, value }) => (
            <div key={label}>
              <div style={{ fontSize: '.68rem', color: 'var(--slate-400)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: '.2rem' }}>{label}</div>
              <div style={{ fontSize: '.9rem', fontWeight: 700, color: 'var(--navy-900)', textTransform: 'capitalize' }}>{value}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}