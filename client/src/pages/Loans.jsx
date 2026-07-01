import { useState } from 'react';
import { FileText, Calculator } from 'lucide-react';
import ApplyLoan     from '../components/loans/ApplyLoan';
import LoanStatus    from '../components/loans/LoanStatus';
import EMICalculator from '../components/loans/EMIcalculator';

export default function Loans() {
  const [tab, setTab] = useState('status');

  return (
    <div className="page-wrapper">
      <div style={{ marginBottom: '1.75rem' }}>
        <h1 style={{ fontSize: '1.6rem', color: 'var(--navy-900)' }}>Loans</h1>
        <p style={{ color: 'var(--slate-500)', marginTop: '.25rem' }}>Apply for loans and track your applications</p>
      </div>

      <div style={{ display: 'flex', gap: '.5rem', marginBottom: '1.5rem', background: 'var(--slate-100)', padding: '.35rem', borderRadius: 'var(--radius-md)', width: 'fit-content' }}>
        {[
          { key: 'status', icon: FileText,   label: 'My Loans' },
          { key: 'apply',  icon: FileText,   label: 'Apply for Loan' },
          { key: 'emi',    icon: Calculator, label: 'EMI Calculator' },
        ].map(({ key, icon: Icon, label }) => (
          <button key={key} onClick={() => setTab(key)} className={`btn btn-sm${tab === key ? ' btn-primary' : ' btn-ghost'}`}>
            <Icon size={14} /> {label}
          </button>
        ))}
      </div>

      <div className="card card-pad">
        {tab === 'status' && <LoanStatus />}
        {tab === 'apply'  && <ApplyLoan onSuccess={() => setTab('status')} />}
        {tab === 'emi'    && <EMICalculator />}
      </div>
    </div>
  );
}