import { useState } from 'react';
import { useSelector } from 'react-redux';
import { QRCodeSVG } from 'qrcode.react';
import { Copy, Check, QrCode } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ReceiveMoney() {
  const { accounts } = useSelector((state) => state.accounts);
  const { user } = useSelector((state) => state.auth);
  const [accountId, setAccountId] = useState(accounts?.[0]?.id || '');
  const [amount, setAmount] = useState('');
  const [copied, setCopied] = useState(false);

  const account = accounts.find(a => a.id === accountId);
  const upiId = account ? `${account.accountNumber}@nexbank` : '';
  const payeeName = `${user?.firstName || ''} ${user?.lastName || ''}`.trim() || 'NexBank User';

  // Standard UPI deep-link format used by real UPI apps (GPay, PhonePe, Paytm, etc.)
  const buildUpiLink = () => {
    if (!upiId) return '';
    const params = new URLSearchParams({
      pa: upiId,          // payee address
      pn: payeeName,       // payee name
      cu: 'INR',
    });
    if (amount && Number(amount) > 0) params.set('am', amount);
    return `upi://pay?${params.toString()}`;
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(upiId);
    setCopied(true);
    toast.success('UPI ID copied!');
    setTimeout(() => setCopied(false), 2000);
  };

  if (!accounts || accounts.length === 0) {
    return <div className="empty-state"><p>No accounts found. Open an account first.</p></div>;
  }

  return (
    <div>
      <div className="form-group">
        <label className="form-label">Select Account</label>
        <select className="form-input" value={accountId} onChange={e => setAccountId(e.target.value)}>
          {accounts.map(a => (
            <option key={a.id} value={a.id}>
              {a.accountType?.toUpperCase()} — ···{String(a.accountNumber).slice(-4)}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label className="form-label">Amount (optional)</label>
        <input
          className="form-input"
          type="number"
          placeholder="Leave blank to let payer enter amount"
          min="1"
          value={amount}
          onChange={e => setAmount(e.target.value)}
        />
      </div>

      {account && (
        <div style={{
          display: 'flex', flexDirection: 'column', alignItems: 'center',
          gap: '1rem', padding: '1.5rem', background: 'var(--slate-50)',
          border: '1.5px solid var(--slate-200)', borderRadius: 'var(--radius-md)',
          marginTop: '1.25rem',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '.4rem', color: 'var(--navy-700)', fontWeight: 600, fontSize: '.85rem' }}>
            <QrCode size={16} /> Scan to Pay
          </div>

          <div style={{ background: 'white', padding: '1rem', borderRadius: 'var(--radius-md)', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
            <QRCodeSVG value={buildUpiLink()} size={200} level="M" includeMargin={false} />
          </div>

          <div style={{ width: '100%', textAlign: 'center' }}>
            <p style={{ fontSize: '.72rem', color: 'var(--slate-500)', marginBottom: '.25rem' }}>Your UPI ID</p>
            <div style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '.6rem',
              background: 'white', border: '1px solid var(--slate-200)', borderRadius: 'var(--radius-sm)',
              padding: '.6rem 1rem', fontWeight: 700, color: 'var(--navy-900)', fontSize: '.9rem',
            }}>
              <span>{upiId}</span>
              <button
                onClick={handleCopy}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: copied ? 'var(--green-500)' : 'var(--navy-500)', display: 'flex' }}
                aria-label="Copy UPI ID"
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
              </button>
            </div>
          </div>

          <p style={{ fontSize: '.72rem', color: 'var(--slate-400)', textAlign: 'center' }}>
            Share this QR or UPI ID with anyone to receive money directly into ···{String(account.accountNumber).slice(-4)}
          </p>
        </div>
      )}
    </div>
  );
}