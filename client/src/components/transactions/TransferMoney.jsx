import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowRight, Send, AlertCircle } from 'lucide-react';
import { transferMoney } from '../../redux/slices/transactionSlice';
import toast from 'react-hot-toast';

export default function TransferMoney({ onSuccess }) {
  const dispatch = useDispatch();
  const { accounts } = useSelector(s => s.accounts);
  const { loading } = useSelector(s => s.transactions);

  const [form, setForm] = useState({ fromAccount: '', toAccountNumber: '', amount: '', description: '' });
  const [errors, setErrors] = useState({});
  const [confirm, setConfirm] = useState(false);

  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

  const validate = () => {
    const e = {};
    if (!form.fromAccount) e.fromAccount = 'Select source account';
    if (!form.toAccountNumber.trim()) e.toAccountNumber = 'Enter recipient account number';
    if (!form.amount || Number(form.amount) <= 0) e.amount = 'Enter valid amount';
    const src = accounts.find(a => a.id === form.fromAccount);
    if (src && Number(form.amount) > src.balance) e.amount = `Insufficient balance (₹${src.balance?.toLocaleString('en-IN')})`;
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleReview = (e) => { e.preventDefault(); if (validate()) setConfirm(true); };

  const handleSubmit = async () => {
    try {
      await dispatch(transferMoney({ fromAccountId: form.fromAccount, toAccountNumber: form.toAccountNumber, amount: Number(form.amount), description: form.description })).unwrap();
      toast.success('Transfer successful!');
      setForm({ fromAccount: '', toAccountNumber: '', amount: '', description: '' });
      setConfirm(false);
      onSuccess?.();
    } catch (err) {
      toast.error(err || 'Transfer failed');
      setConfirm(false);
    }
  };

  const fmt = n => `₹${Number(n).toLocaleString('en-IN')}`;
  const srcAcc = accounts.find(a => a.id === form.fromAccount);

  if (confirm) {
    return (
      <div>
        <div style={{ background: 'var(--slate-50)', border: '1.5px solid var(--slate-200)', borderRadius: 'var(--radius-md)', padding: '1.25rem', marginBottom: '1.25rem' }}>
          <h4 style={{ color: 'var(--navy-900)', marginBottom: '1rem' }}>Confirm Transfer</h4>
          {[
            { label: 'From',   value: `Account ending in ...${String(srcAcc?.accountNumber).slice(-4)}` },
            { label: 'To',     value: form.toAccountNumber },
            { label: 'Amount', value: fmt(form.amount) },
            { label: 'Note',   value: form.description || '—' },
          ].map(({ label, value }) => (
            <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '.5rem 0', borderBottom: '1px solid var(--slate-100)', fontSize: '.875rem' }}>
              <span style={{ color: 'var(--slate-500)' }}>{label}</span>
              <span style={{ fontWeight: 600, color: 'var(--navy-900)' }}>{value}</span>
            </div>
          ))}
        </div>
        <div className="alert alert-warning" style={{ fontSize: '.8rem' }}>
          <AlertCircle size={16} /> This action cannot be undone. Please verify the details above.
        </div>
        <div style={{ display: 'flex', gap: '.75rem' }}>
          <button className="btn btn-outline btn-full" onClick={() => setConfirm(false)}>Edit</button>
          <button className="btn btn-primary btn-full" onClick={handleSubmit} disabled={loading}>
            {loading ? 'Processing…' : <><Send size={16} /> Confirm Transfer</>}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleReview}>
      <div className="form-group">
        <label className="form-label">From Account</label>
        <select className={`form-input${errors.fromAccount ? ' error' : ''}`} value={form.fromAccount} onChange={set('fromAccount')}>
          <option value="">Select account</option>
          {accounts.map(a => (
            <option key={a.id} value={a.id}>
              {a.accountType?.toUpperCase()} — ···{String(a.accountNumber).slice(-4)} (₹{a.balance?.toLocaleString('en-IN')})
            </option>
          ))}
        </select>
        {errors.fromAccount && <p className="form-error">{errors.fromAccount}</p>}
      </div>

      <div className="form-group">
        <label className="form-label">Recipient Account Number</label>
        <input className={`form-input${errors.toAccountNumber ? ' error' : ''}`} placeholder="Enter account number" value={form.toAccountNumber} onChange={set('toAccountNumber')} />
        {errors.toAccountNumber && <p className="form-error">{errors.toAccountNumber}</p>}
      </div>

      <div className="form-group">
        <label className="form-label">Amount (₹)</label>
        <input className={`form-input${errors.amount ? ' error' : ''}`} type="number" placeholder="0.00" min="1" value={form.amount} onChange={set('amount')} />
        {errors.amount && <p className="form-error">{errors.amount}</p>}
        {srcAcc && <p className="form-hint">Available balance: ₹{srcAcc.balance?.toLocaleString('en-IN')}</p>}
      </div>

      <div className="form-group">
        <label className="form-label">Remarks (optional)</label>
        <input className="form-input" placeholder="e.g. Rent payment" value={form.description} onChange={set('description')} />
      </div>

      <button type="submit" className="btn btn-primary btn-full btn-lg">
        Review Transfer <ArrowRight size={18} />
      </button>
    </form>
  );
}