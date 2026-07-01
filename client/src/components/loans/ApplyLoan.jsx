import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { FileText, ArrowRight } from 'lucide-react';
import { applyLoan } from '../../redux/slices/loanSlice';
import { fetchAccounts } from '../../redux/slices/accountSlice';
import EMICalculator from './EMIcalculator';
import toast from 'react-hot-toast';

const LOAN_TYPES = [
  { value: 'personal', label: 'Personal Loan', rate: '10.99', icon: '👤', desc: 'For personal expenses, medical, travel etc.' },
  { value: 'home',     label: 'Home Loan',     rate: '8.50',  icon: '🏠', desc: 'Purchase, construct or renovate your home.' },
  { value: 'car',      label: 'Car Loan',      rate: '9.25',  icon: '🚗', desc: 'Finance your dream car.' },
  { value: 'education',label: 'Education Loan',rate: '9.00',  icon: '🎓', desc: 'Invest in your future.' },
  { value: 'business', label: 'Business Loan', rate: '12.00', icon: '💼', desc: 'Grow your business with capital.' },
];

export default function ApplyLoan({ onSuccess }) {
  const dispatch = useDispatch();
  const { loading } = useSelector(s => s.loans);

  const [form, setForm] = useState({ loanType: '', amount: '', tenure: '', purpose: '', accountId: '' });
  const [errors, setErrors] = useState({});
  const { accounts } = useSelector(s => s.accounts);

    useEffect(() => {
    dispatch(fetchAccounts());
  }, [dispatch]);

  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));
  const selectedType = LOAN_TYPES.find(t => t.value === form.loanType);

  const validate = () => {
    const e = {};
    if (!form.loanType)  e.loanType  = 'Select loan type';
    if (!form.amount || Number(form.amount) < 10000) e.amount = 'Minimum loan amount is ₹10,000';
    if (!form.tenure || Number(form.tenure) < 3)     e.tenure = 'Minimum 3 months tenure';
    if (!form.accountId) e.accountId = 'Select disbursement account';
    if (!form.purpose.trim()) e.purpose = 'Describe your loan purpose';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    try {
      await dispatch(applyLoan({ ...form, amount: Number(form.amount), tenure: Number(form.tenure) })).unwrap();
      toast.success('Loan application submitted successfully!');
      onSuccess?.();
    } catch (err) {
      toast.error(err || 'Application failed');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Loan Type */}
      <div style={{ marginBottom: '1.25rem' }}>
        <label className="form-label">Loan Type</label>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: '.6rem' }}>
          {LOAN_TYPES.map(t => (
            <div
              key={t.value}
              onClick={() => setForm(f => ({ ...f, loanType: t.value }))}
              style={{
                padding: '.85rem', borderRadius: 'var(--radius-md)',
                border: `2px solid ${form.loanType === t.value ? 'var(--navy-500)' : 'var(--slate-200)'}`,
                background: form.loanType === t.value ? 'rgba(29,78,216,.04)' : 'white',
                cursor: 'pointer', transition: 'all .15s',
              }}
            >
              <div style={{ fontSize: '1.4rem', marginBottom: '.3rem' }}>{t.icon}</div>
              <div style={{ fontWeight: 600, fontSize: '.825rem', color: 'var(--navy-900)' }}>{t.label}</div>
              <div style={{ fontSize: '.72rem', color: 'var(--slate-500)' }}>@ {t.rate}% p.a.</div>
            </div>
          ))}
        </div>
        {errors.loanType && <p className="form-error">{errors.loanType}</p>}
      </div>

      <div className="grid-2">
        <div className="form-group">
          <label className="form-label">Loan Amount (₹)</label>
          <input className={`form-input${errors.amount ? ' error' : ''}`} type="number" placeholder="Min ₹10,000" value={form.amount} onChange={set('amount')} min="10000" />
          {errors.amount && <p className="form-error">{errors.amount}</p>}
        </div>
        <div className="form-group">
          <label className="form-label">Tenure (months)</label>
          <input className={`form-input${errors.tenure ? ' error' : ''}`} type="number" placeholder="e.g. 60" value={form.tenure} onChange={set('tenure')} min="3" />
          {errors.tenure && <p className="form-error">{errors.tenure}</p>}
        </div>
      </div>

      <div className="form-group">
        <label className="form-label">Disbursement Account</label>
        <select className={`form-input${errors.accountId ? ' error' : ''}`} value={form.accountId} onChange={set('accountId')}>
  <option value="">Select account</option>
  {accounts.map(a => (
    <option key={a.id} value={a.id}>
      {a.accountType?.toUpperCase()} — ···{String(a.accountNumber).slice(-4)}
    </option>
  ))}
</select>
        {errors.accountId && <p className="form-error">{errors.accountId}</p>}
      </div>

      <div className="form-group">
        <label className="form-label">Purpose of Loan</label>
        <textarea
          className={`form-input${errors.purpose ? ' error' : ''}`}
          placeholder="Briefly describe why you need this loan…"
          value={form.purpose}
          onChange={set('purpose')}
          rows={3}
          style={{ resize: 'vertical' }}
        />
        {errors.purpose && <p className="form-error">{errors.purpose}</p>}
      </div>

      {/* Live EMI Preview */}
      {form.amount && form.tenure && selectedType && (
        <div style={{ background: 'var(--slate-50)', borderRadius: 'var(--radius-md)', padding: '1rem', marginBottom: '1.25rem', border: '1px solid var(--slate-200)' }}>
          <EMICalculator defaultAmount={form.amount} defaultRate={selectedType.rate} defaultTenure={form.tenure} />
        </div>
      )}

      <button type="submit" className="btn btn-primary btn-full btn-lg" disabled={loading}>
        {loading ? 'Submitting Application…' : <><FileText size={18} /> Submit Application <ArrowRight size={18} /></>}
      </button>
    </form>
  );
}