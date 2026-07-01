import { useState } from 'react';
import { Eye, EyeOff, Lock, Unlock, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const fmt = (n) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(n);

export default function CreditCard({ card, onFreeze, onUnfreeze }) {
  const [showDetails, setShowDetails] = useState(false);

  const isFrozen   = card?.status === 'frozen';
  const limit      = card?.creditLimit    || 200000;
  const used       = card?.usedAmount     || 0;
  const available  = limit - used;
  const utilPct    = Math.min(Math.round((used / limit) * 100), 100);
  const dueDate    = card?.dueDate        || '2026-07-05';
  const dueAmount  = card?.dueAmount      || 0;

  const masked = showDetails
    ? card?.cardNumber || '5555 5555 5555 4444'
    : `•••• •••• •••• ${(card?.cardNumber || '').slice(-4) || '4444'}`;

  const utilColor = utilPct > 80 ? 'var(--red-500)' : utilPct > 50 ? 'var(--yellow-500)' : 'var(--green-500)';

  return (
    <div>
      {/* Gold Credit Card */}
      <div
        className="bank-card bank-card-gold"
        style={{
          filter: isFrozen ? 'grayscale(.7)' : 'none',
          transition: 'filter .4s',
          position: 'relative',
        }}
      >
        {isFrozen && (
          <div style={{
            position: 'absolute', inset: 0, display: 'flex', alignItems: 'center',
            justifyContent: 'center', background: 'rgba(0,0,0,.4)',
            borderRadius: 'var(--radius-xl)', zIndex: 2,
          }}>
            <div style={{ textAlign: 'center', color: 'white' }}>
              <Lock size={30} style={{ margin: '0 auto .4rem' }} />
              <div style={{ fontWeight: 700, fontSize: '.9rem' }}>Card Frozen</div>
            </div>
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
          <div>
            <div style={{ color: 'rgba(255,255,255,.55)', fontSize: '.6rem', textTransform: 'uppercase', letterSpacing: '.1em' }}>Credit Card</div>
            <div style={{ color: 'white', fontWeight: 800, fontSize: '1rem' }}>NovaBanc GOLD</div>
          </div>
          <button
            onClick={() => setShowDetails(s => !s)}
            style={{ background: 'rgba(255,255,255,.15)', border: 'none', borderRadius: 8, padding: '.3rem .5rem', color: 'white', cursor: 'pointer' }}
          >
            {showDetails ? <EyeOff size={13} /> : <Eye size={13} />}
          </button>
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
            <div className="bank-card-value">{card?.expiryDate || '12/29'}</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div className="bank-card-label">Credit Limit</div>
            <div className="bank-card-value">{fmt(limit)}</div>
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
          {isFrozen ? <><Unlock size={14} /> Unfreeze</> : <><Lock size={14} /> Freeze</>}
        </button>
        <button className="btn btn-gold btn-sm" style={{ flex: 1 }} onClick={() => toast('Pay bill feature coming soon', { icon: '💳' })}>
          Pay Bill
        </button>
      </div>

      {/* Utilisation */}
      <div className="card card-pad" style={{ marginTop: '1rem' }}>
        <div style={{ marginBottom: '1rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '.35rem' }}>
            <span style={{ fontSize: '.78rem', fontWeight: 600, color: 'var(--navy-900)' }}>Credit Utilisation</span>
            <span style={{ fontSize: '.78rem', fontWeight: 700, color: utilColor }}>{utilPct}%</span>
          </div>
          <div className="progress-bar">
            <div style={{ height: '100%', borderRadius: 50, background: utilColor, width: `${utilPct}%`, transition: 'width .6s' }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '.5rem', fontSize: '.72rem', color: 'var(--slate-500)' }}>
            <span>Used: <strong style={{ color: 'var(--navy-900)' }}>{fmt(used)}</strong></span>
            <span>Available: <strong style={{ color: 'var(--green-500)' }}>{fmt(available)}</strong></span>
          </div>
        </div>

        {utilPct > 80 && (
          <div className="alert alert-warning" style={{ fontSize: '.78rem', padding: '.65rem .85rem' }}>
            <AlertCircle size={14} />
            High utilisation may affect your credit score.
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: '1rem', marginTop: '.5rem' }}>
          {[
            { label: 'Amount Due',    value: fmt(dueAmount), highlight: dueAmount > 0 },
            { label: 'Due Date',      value: new Date(dueDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) },
            { label: 'Reward Points', value: (card?.rewardPoints || 1240).toLocaleString('en-IN') },
            { label: 'Card Status',   value: card?.status || 'Active' },
          ].map(({ label, value, highlight }) => (
            <div key={label}>
              <div style={{ fontSize: '.68rem', color: 'var(--slate-400)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: '.2rem' }}>{label}</div>
              <div style={{ fontSize: '.9rem', fontWeight: 700, color: highlight ? 'var(--red-500)' : 'var(--navy-900)', textTransform: 'capitalize' }}>{value}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}