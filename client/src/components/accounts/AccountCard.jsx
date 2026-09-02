import { Eye, EyeOff, Copy, Wifi } from 'lucide-react';
import { useState } from 'react';
import { formatCurrency } from '../../utils/helpers';
import toast from 'react-hot-toast';
import './Accounts.css';

const CARD_THEMES = {
  savings: {
    bg: 'linear-gradient(135deg, #1a56db 0%, #1e3a8a 50%, #0f1f4a 100%)',
    shimmer: 'rgba(99,179,237,0.18)',
    accent: '#60a5fa',
    label: 'SAVINGS',
  },
  current: {
    bg: 'linear-gradient(135deg, #0e7490 0%, #065f73 50%, #022d3a 100%)',
    shimmer: 'rgba(45,212,191,0.15)',
    accent: '#2dd4bf',
    label: 'CURRENT',
  },
  fixed_deposit: {
    bg: 'linear-gradient(135deg, #7c3aed 0%, #5b21b6 50%, #2e1065 100%)',
    shimmer: 'rgba(167,139,250,0.18)',
    accent: '#a78bfa',
    label: 'FIXED DEPOSIT',
  },
  salary: {
    bg: 'linear-gradient(135deg, #059669 0%, #065f46 50%, #022c22 100%)',
    shimmer: 'rgba(52,211,153,0.15)',
    accent: '#34d399',
    label: 'SALARY',
  },
};

const AccountCard = ({ account }) => {
  const [showNum, setShowNum] = useState(false);
  const [hovered, setHovered] = useState(false);

  const num       = String(account.accountNumber || '');
  const displayed = showNum ? num : `•••• •••• ${num.slice(-4)}`;
  const theme     = CARD_THEMES[account.accountType] || CARD_THEMES.savings;

  const copy = () => {
    navigator.clipboard.writeText(num);
    toast.success('Copied!');
  };

  // fake valid thru from account creation date
  const created = account.createdAt ? new Date(account.createdAt) : new Date();
  const validThru = `${String(created.getMonth() + 1).padStart(2, '0')}/${String(created.getFullYear() + 5).slice(-2)}`;

  return (
    <div
      className={`bank-card${hovered ? ' hovered' : ''}`}
      style={{ '--shimmer': theme.shimmer, '--accent': theme.accent, background: theme.bg }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Holographic shimmer overlay */}
      <div className="card-shimmer" />

      {/* Radial glow top-left */}
      <div className="card-glow" />

      {/* ── TOP ROW ── */}
      <div className="bank-card-top">
        <div>
          <p className="bank-card-bank">NEXABANK</p>
          <p className="bank-card-type">{theme.label} ACCOUNT</p>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8 }}>
          {/* NFC / Contactless */}
          <div className="nfc-icon">
            <Wifi size={20} style={{ transform: 'rotate(90deg)' }} />
          </div>
          {/* Chip */}
          <div className="bank-card-chip">
            <div className="chip-lines">
              <span /><span /><span /><span />
            </div>
          </div>
        </div>
      </div>

      {/* ── ACCOUNT NUMBER ── */}
      <div className="bank-card-number">
        <span className="card-num-text">{displayed}</span>
        <div style={{ display: 'flex', gap: 6 }}>
          <button className="card-icon-btn" onClick={() => setShowNum(p => !p)} title={showNum ? 'Hide' : 'Show'}>
            {showNum ? <EyeOff size={13} /> : <Eye size={13} />}
          </button>
          <button className="card-icon-btn" onClick={copy} title="Copy">
            <Copy size={13} />
          </button>
        </div>
      </div>

      {/* ── FOOTER ── */}
      <div className="bank-card-footer">
        <div>
          <p className="bank-card-label">Account Holder</p>
          <p className="bank-card-holder">
            {account.holderName || 'NexaBank Member'}
          </p>
        </div>
        <div>
          <p className="bank-card-label">Valid Thru</p>
          <p className="bank-card-ifsc">{validThru}</p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <p className="bank-card-label">Balance</p>
          <p className="bank-card-balance">{formatCurrency(account.balance)}</p>
        </div>
      </div>

      {/* ── CARD NETWORK LOGO (bottom-right decorative) ── */}
      <div className="card-network">
        <div className="card-network-c1" />
        <div className="card-network-c2" />
      </div>
    </div>
  );
};

export default AccountCard;