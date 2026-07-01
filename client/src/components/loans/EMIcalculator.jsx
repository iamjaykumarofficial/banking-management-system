import { useState, useMemo } from 'react';
import { Calculator } from 'lucide-react';

export default function EMICalculator({ defaultAmount = '', defaultRate = '', defaultTenure = '' }) {
  const [amount, setAmount]   = useState(String(defaultAmount));
  const [rate, setRate]       = useState(String(defaultRate));
  const [tenure, setTenure]   = useState(String(defaultTenure));

  const result = useMemo(() => {
    const P = Number(amount);
    const R = Number(rate) / 12 / 100;
    const N = Number(tenure);
    if (!P || !R || !N) return null;
    const emi  = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1);
    const total = emi * N;
    const interest = total - P;
    return { emi, total, interest };
  }, [amount, rate, tenure]);

  const fmt = n => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '.6rem', marginBottom: '1.25rem' }}>
        <div style={{ width: 36, height: 36, background: 'rgba(29,78,216,.1)', borderRadius: 10, display: 'grid', placeItems: 'center', color: 'var(--navy-600)' }}>
          <Calculator size={18} />
        </div>
        <div>
          <div style={{ fontWeight: 700, color: 'var(--navy-900)' }}>EMI Calculator</div>
          <div style={{ fontSize: '.75rem', color: 'var(--slate-500)' }}>Calculate your monthly installment</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', marginBottom: '1.25rem' }}>
        <div className="form-group" style={{ margin: 0 }}>
          <label className="form-label">Loan Amount (₹)</label>
          <input className="form-input" type="number" placeholder="500000" value={amount} onChange={e => setAmount(e.target.value)} />
        </div>
        <div className="form-group" style={{ margin: 0 }}>
          <label className="form-label">Interest Rate (% p.a.)</label>
          <input className="form-input" type="number" placeholder="10.5" step="0.1" value={rate} onChange={e => setRate(e.target.value)} />
        </div>
        <div className="form-group" style={{ margin: 0 }}>
          <label className="form-label">Tenure (months)</label>
          <input className="form-input" type="number" placeholder="60" value={tenure} onChange={e => setTenure(e.target.value)} />
        </div>
      </div>

      {result ? (
        <div style={{ background: 'linear-gradient(135deg, var(--navy-900), var(--navy-700))', borderRadius: 'var(--radius-md)', padding: '1.25rem', color: 'white' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1rem', textAlign: 'center' }}>
            <div>
              <div style={{ fontSize: '.7rem', color: 'rgba(255,255,255,.6)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: '.4rem' }}>Monthly EMI</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--gold-400)' }}>{fmt(result.emi)}</div>
            </div>
            <div>
              <div style={{ fontSize: '.7rem', color: 'rgba(255,255,255,.6)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: '.4rem' }}>Total Amount</div>
              <div style={{ fontSize: '1.25rem', fontWeight: 700 }}>{fmt(result.total)}</div>
            </div>
            <div>
              <div style={{ fontSize: '.7rem', color: 'rgba(255,255,255,.6)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: '.4rem' }}>Total Interest</div>
              <div style={{ fontSize: '1.25rem', fontWeight: 700, color: '#fca5a5' }}>{fmt(result.interest)}</div>
            </div>
          </div>
          <div style={{ marginTop: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '.72rem', color: 'rgba(255,255,255,.6)', marginBottom: '.35rem' }}>
              <span>Principal: {Math.round((Number(amount)/result.total)*100)}%</span>
              <span>Interest: {Math.round((result.interest/result.total)*100)}%</span>
            </div>
            <div className="progress-bar" style={{ background: 'rgba(255,255,255,.2)' }}>
              <div className="progress-fill progress-fill-gold" style={{ width: `${Math.round((Number(amount)/result.total)*100)}%` }} />
            </div>
          </div>
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '1.5rem', background: 'var(--slate-50)', borderRadius: 'var(--radius-md)', color: 'var(--slate-400)' }}>
          <Calculator size={28} style={{ margin: '0 auto .5rem' }} />
          <p style={{ fontSize: '.875rem' }}>Enter loan details to calculate EMI</p>
        </div>
      )}
    </div>
  );
}