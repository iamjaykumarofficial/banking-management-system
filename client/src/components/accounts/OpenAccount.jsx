import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { PiggyBank, Briefcase, Wallet, Check } from 'lucide-react';
import { createAccount, fetchAccounts } from '../../redux/slices/accountSlice';
import toast from 'react-hot-toast';

const ACCOUNT_TYPES = [
  { value: 'savings', label: 'Savings Account', desc: 'Earn interest on your balance', icon: PiggyBank, color: 'var(--green-500)' },
  { value: 'current', label: 'Current Account', desc: 'For business & frequent transactions', icon: Briefcase, color: 'var(--navy-500)' },
  { value: 'salary',  label: 'Salary Account',  desc: 'Zero balance, for salaried employees', icon: Wallet, color: 'var(--accent, #f59e0b)' },
];

export default function OpenAccount({ onSuccess }) {
  const dispatch = useDispatch();
  const { loading } = useSelector(s => s.accounts);
  const [selected, setSelected] = useState('savings');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await dispatch(createAccount({ accountType: selected })).unwrap();
      toast.success('New account opened successfully!');
      dispatch(fetchAccounts());
      onSuccess?.();
    } catch (err) {
      toast.error(err || 'Failed to open account');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <p style={{ color: 'var(--slate-500)', fontSize: '.85rem', marginBottom: '1.25rem' }}>
        Choose the type of account you'd like to open. You can have multiple accounts under your profile.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '.75rem', marginBottom: '1.5rem' }}>
        {ACCOUNT_TYPES.map(({ value, label, desc, icon: Icon, color }) => {
          const active = selected === value;
          return (
            <div
              key={value}
              onClick={() => setSelected(value)}
              style={{
                display: 'flex', alignItems: 'center', gap: '1rem',
                padding: '1rem 1.1rem',
                border: active ? `2px solid ${color}` : '1.5px solid var(--slate-200)',
                background: active ? `${color}11` : 'white',
                borderRadius: 'var(--radius-md)',
                cursor: 'pointer',
                transition: 'all .15s',
              }}
            >
              <div style={{
                width: 42, height: 42, borderRadius: '50%',
                background: `${color}1a`, color,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
              }}>
                <Icon size={20} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: '.9rem', color: 'var(--navy-900)' }}>{label}</div>
                <div style={{ fontSize: '.78rem', color: 'var(--slate-500)' }}>{desc}</div>
              </div>
              {active && (
                <div style={{
                  width: 22, height: 22, borderRadius: '50%', background: color,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                }}>
                  <Check size={13} color="white" strokeWidth={3} />
                </div>
              )}
            </div>
          );
        })}
      </div>

      <button type="submit" className="btn btn-primary btn-full btn-lg" disabled={loading}>
        {loading ? 'Opening account…' : 'Open Account'}
      </button>
    </form>
  );
}