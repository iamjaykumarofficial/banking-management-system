import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { PlusCircle, MinusCircle } from 'lucide-react';
import { depositMoney, withdrawMoney } from '../../redux/slices/transactionSlice';
import { fetchAccounts } from '../../redux/slices/accountSlice';
import toast from 'react-hot-toast';

function TransactionForm({ type, onSuccess }) {
  const dispatch = useDispatch();
  const { accounts } = useSelector((state) => state.accounts);
  const { loading } = useSelector(s => s.transactions);
  const [form, setForm] = useState({ accountId: '', amount: '', description: '' });
  const [errors, setErrors] = useState({});

  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));
  const srcAcc = accounts.find(a => a.id === form.accountId);

  const validate = () => {
    const e = {};
    if (!form.accountId) e.accountId = 'Select account';
    if (!form.amount || Number(form.amount) <= 0) e.amount = 'Enter valid amount';
    if (type === 'withdraw' && srcAcc && Number(form.amount) > srcAcc.balance) {
      e.amount = `Insufficient balance (₹${srcAcc.balance?.toLocaleString('en-IN')})`;
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    try {
      const action = type === 'deposit' ? depositMoney : withdrawMoney;
      await dispatch(action({ accountId: form.accountId, amount: Number(form.amount), description: form.description })).unwrap();
      toast.success(`${type === 'deposit' ? 'Deposit' : 'Withdrawal'} successful!`);
      dispatch(fetchAccounts());
      setForm({ accountId: '', amount: '', description: '' });
      onSuccess?.();
    } catch (err) {
      toast.error(err || 'Transaction failed');
    }
  };

  const isDeposit = type === 'deposit';
  const color = isDeposit ? 'var(--green-500)' : 'var(--red-500)';
  const Icon = isDeposit ? PlusCircle : MinusCircle;

  return (
    <form onSubmit={handleSubmit}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '.75rem', padding: '1rem', background: isDeposit ? 'var(--green-100)' : 'var(--red-100)', borderRadius: 'var(--radius-md)', marginBottom: '1.25rem' }}>
        <Icon size={22} color={color} />
        <div>
          <div style={{ fontWeight: 700, color, fontSize: '.9rem' }}>{isDeposit ? 'Cash Deposit' : 'Cash Withdrawal'}</div>
          <div style={{ fontSize: '.75rem', color: 'var(--slate-600)' }}>{isDeposit ? 'Add funds to your account' : 'Withdraw funds from your account'}</div>
        </div>
      </div>

      <div className="form-group">
        <label className="form-label">Select Account</label>
        <select className={`form-input${errors.accountId ? ' error' : ''}`} value={form.accountId} onChange={set('accountId')}>
          <option value="">Choose account</option>
          {accounts.map(a => (
            <option key={a.id} value={a.id}>
              {a.accountType?.toUpperCase()} — ···{String(a.accountNumber).slice(-4)} (₹{a.balance?.toLocaleString('en-IN')})
            </option>
          ))}
        </select>
        {errors.accountId && <p className="form-error">{errors.accountId}</p>}
      </div>

      <div className="form-group">
        <label className="form-label">Amount (₹)</label>
        <input
          className={`form-input${errors.amount ? ' error' : ''}`}
          type="number"
          placeholder="Enter amount"
          min="1"
          value={form.amount}
          onChange={set('amount')}
        />
        {errors.amount && <p className="form-error">{errors.amount}</p>}
        {srcAcc && <p className="form-hint">Current balance: ₹{srcAcc.balance?.toLocaleString('en-IN')}</p>}
      </div>

      <div className="form-group">
        <label className="form-label">Remarks (optional)</label>
        <input className="form-input" placeholder={isDeposit ? 'e.g. Salary credit' : 'e.g. ATM withdrawal'} value={form.description} onChange={set('description')} />
      </div>

      <button type="submit" className={`btn btn-full btn-lg`} style={{ background: color, color: 'white', boxShadow: `0 2px 8px ${color}44` }} disabled={loading}>
        {loading ? 'Processing…' : <><Icon size={18} /> {isDeposit ? 'Deposit' : 'Withdraw'}</>}
      </button>
    </form>
  );
}

export function Deposit(props)  { return <TransactionForm type="deposit"  {...props} />; }
export function Withdraw(props) { return <TransactionForm type="withdraw" {...props} />; }
export default TransactionForm;