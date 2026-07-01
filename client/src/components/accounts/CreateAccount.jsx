import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { createAccount } from '../../redux/slices/accountSlice';
import toast from 'react-hot-toast';

const CreateAccount = ({ onSuccess }) => {
  const dispatch = useDispatch();
  const { loading } = useSelector(s => s.accounts);
  const [type, setType] = useState('savings');

  const submit = async e => {
    e.preventDefault();
    const res = await dispatch(createAccount({ accountType: type }));
    if (createAccount.fulfilled.match(res)) {
      toast.success('Account created successfully!');
      onSuccess && onSuccess();
    } else {
      toast.error('Failed to create account');
    }
  };

  return (
    <form onSubmit={submit}>
      <div className="form-group">
        <label className="form-label">Account Type</label>
        <select className="form-control form-select" value={type} onChange={e => setType(e.target.value)}>
          <option value="savings">Savings Account — 3.5% interest p.a.</option>
          <option value="current">Current Account — Zero balance</option>
          <option value="fixed_deposit">Fixed Deposit — Up to 7% interest</option>
        </select>
      </div>
      <div style={{ background:'var(--gray-50)', borderRadius:10, padding:'14px 16px', marginBottom:18, border:'1px solid var(--border)', fontSize:'0.85rem', color:'var(--gray-600)', lineHeight:1.7 }}>
        {type === 'savings'       && '✅ Ideal for everyday banking. Minimum balance ₹500. Earns 3.5% interest.'}
        {type === 'current'       && '✅ For businesses & high-frequency transactions. No interest. Zero balance.'}
        {type === 'fixed_deposit' && '✅ Lock money for fixed returns. Up to 7% p.a. Minimum ₹1,000.'}
      </div>
      <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
        {loading ? <span className="btn-loading-spinner"/> : 'Open Account'}
      </button>
    </form>
  );
};

export default CreateAccount;