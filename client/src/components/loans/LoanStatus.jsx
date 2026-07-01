import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Clock, CheckCircle, XCircle, TrendingUp } from 'lucide-react';
import { fetchLoans } from '../../redux/slices/loanSlice';

const fmt = n => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

const STATUS_MAP = {
  pending:  { icon: Clock,         color: 'var(--yellow-500)', bg: 'var(--yellow-100)', badge: 'badge-yellow', label: 'Under Review' },
  approved: { icon: CheckCircle,   color: 'var(--green-500)',  bg: 'var(--green-100)',  badge: 'badge-green',  label: 'Approved' },
  rejected: { icon: XCircle,       color: 'var(--red-500)',    bg: 'var(--red-100)',    badge: 'badge-red',    label: 'Rejected' },
  active:   { icon: TrendingUp,    color: 'var(--navy-600)',   bg: 'rgba(29,78,216,.1)',badge: 'badge-blue',   label: 'Active' },
};

const calcEMI = (P, annualRate, months) => {
  const R = annualRate / 12 / 100;
  if (!R) return P / months;
  return (P * R * Math.pow(1 + R, months)) / (Math.pow(1 + R, months) - 1);
};

export default function LoanStatus() {
  const dispatch = useDispatch();
  const { loans, loading } = useSelector(s => s.loans);

  useEffect(() => { dispatch(fetchLoans()); }, [dispatch]);

  if (loading) return <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--slate-400)' }}>Loading loans…</div>;

  if (loans.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon"><TrendingUp size={24} /></div>
        <h3>No loan applications</h3>
        <p>Apply for a loan to get started.</p>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {loans.map(loan => {
        const st = STATUS_MAP[loan.status] || STATUS_MAP.pending;
        const Icon = st.icon;
        const emi = calcEMI(loan.amount, loan.interestRate || 10.99, loan.tenure);
        const paid = loan.paidInstallments || 0;
        const progress = Math.round((paid / loan.tenure) * 100);

        return (
          <div key={loan.id} className="card card-pad" style={{ borderLeft: `4px solid ${st.color}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', gap: '.75rem', alignItems: 'flex-start' }}>
                <div style={{ width: 40, height: 40, background: st.bg, borderRadius: 10, display: 'grid', placeItems: 'center', color: st.color, flexShrink: 0 }}>
                  <Icon size={18} />
                </div>
                <div>
                  <div style={{ fontWeight: 700, color: 'var(--navy-900)', textTransform: 'capitalize' }}>{loan.loanType} Loan</div>
                  <div style={{ fontSize: '.75rem', color: 'var(--slate-500)', marginTop: '.1rem' }}>
                    Applied {new Date(loan.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                  </div>
                </div>
              </div>
              <span className={`badge ${st.badge}`}><span className="badge-dot" />{st.label}</span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '.75rem', marginBottom: loan.status === 'active' ? '1rem' : 0 }}>
              {[
                { label: 'Principal',    value: fmt(loan.amount) },
                { label: 'Interest Rate',value: `${loan.interestRate || 10.99}% p.a.` },
                { label: 'Tenure',       value: `${loan.tenure} months` },
                { label: 'Monthly EMI',  value: fmt(emi) },
              ].map(({ label, value }) => (
                <div key={label}>
                  <div style={{ fontSize: '.68rem', color: 'var(--slate-400)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: '.25rem' }}>{label}</div>
                  <div style={{ fontSize: '.9rem', fontWeight: 700, color: 'var(--navy-900)' }}>{value}</div>
                </div>
              ))}
            </div>

            {loan.status === 'active' && (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '.75rem', color: 'var(--slate-500)', marginBottom: '.35rem' }}>
                  <span>{paid} of {loan.tenure} installments paid</span>
                  <span style={{ fontWeight: 600 }}>{progress}%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill progress-fill-green" style={{ width: `${progress}%` }} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '.75rem', fontSize: '.78rem' }}>
                  <span style={{ color: 'var(--slate-500)' }}>Outstanding: <strong style={{ color: 'var(--navy-900)' }}>{fmt(loan.amount - (paid * emi))}</strong></span>
                  <span style={{ color: 'var(--slate-500)' }}>Next due: <strong style={{ color: 'var(--red-500)' }}>{loan.nextDueDate ? new Date(loan.nextDueDate).toLocaleDateString('en-IN') : '—'}</strong></span>
                </div>
              </div>
            )}

            {loan.status === 'rejected' && loan.rejectionReason && (
              <div className="alert alert-error" style={{ marginTop: '1rem', fontSize: '.8rem' }}>
                <strong>Reason:</strong> {loan.rejectionReason}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}