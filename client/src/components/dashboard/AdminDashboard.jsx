import { useState, useEffect } from 'react';
import API from '../../api/axios';
import StatisticsCard from './StatisticsCard';
import { Users, CreditCard, ArrowLeftRight, FileText, Check, X } from 'lucide-react';
import { formatCurrency, formatDate } from '../../utils/helpers';
import toast from 'react-hot-toast';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [stats, setStats]               = useState(null);
  const [loans, setLoans]                 = useState([]);
  const [users, setUsers]                 = useState([]);
  const [accounts, setAccounts]           = useState([]);
  const [transactions, setTransactions]   = useState([]);
  const [tab, setTab]                     = useState('loans');
  const [loading, setLoading]             = useState(true);

  const load = async () => {
    try {
      const [s, l, u, a, t] = await Promise.all([
        API.get('/admin/dashboard'),
        API.get('/admin/loans'),
        API.get('/admin/users'),
        API.get('/admin/accounts'),
        API.get('/admin/transactions'),
      ]);
      setStats(s.data.stats);
      setLoans(l.data.loans);
      setUsers(u.data.users);
      setAccounts(a.data.accounts);
      setTransactions(t.data.transactions);
    } catch { toast.error('Failed to load admin data'); }
    finally { setLoading(false); }
  };

  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { load(); }, []);

  const approveLoan = async id => {
    try { await API.put(`/admin/loans/${id}/approve`); toast.success('Loan approved & amount disbursed'); load(); }
    catch (e) { toast.error(e.response?.data?.message || 'Failed'); }
  };
  const rejectLoan = async id => {
    try { await API.put(`/admin/loans/${id}/reject`, { reason: 'Does not meet criteria' }); toast.success('Loan rejected'); load(); }
    catch { toast.error('Failed'); }
  };
  const toggleUser = async id => {
    try { await API.put(`/admin/users/${id}/toggle`); toast.success('User status updated'); load(); }
    catch { toast.error('Failed'); }
  };

  const pending = loans.filter(l => l.status === 'pending');
  const loanBadge = s => ({ active:'success', pending:'warning', rejected:'danger', closed:'gray', approved:'info' }[s] || 'gray');
  const txnBadge = type => ({ deposit:'success', withdrawal:'danger', transfer:'info', loan_disbursement:'success', loan_repayment:'warning' }[type] || 'gray');

  if (loading) return <div style={{ padding: 60, textAlign:'center', color:'var(--gray-400)' }}>Loading admin panel...</div>;

  return (
    <div className="admin-dash fade-in">
      <div className="grid-4">
        <StatisticsCard title="Total Users"    value={stats?.totalUsers || 0}        icon={<Users size={21}/>}          color="blue"   onClick={() => setTab('users')}/>
        <StatisticsCard title="Total Accounts" value={stats?.totalAccounts || 0}     icon={<CreditCard size={21}/>}     color="teal"   onClick={() => setTab('accounts')}/>
        <StatisticsCard title="Transactions"   value={stats?.totalTransactions || 0} icon={<ArrowLeftRight size={21}/>} color="green"  onClick={() => setTab('transactions')}/>
        <StatisticsCard title="Pending Loans"  value={stats?.pendingLoans || 0}      icon={<FileText size={21}/>}       color="orange" onClick={() => setTab('loans')}/>
      </div>

      <div className="admin-tabs">
        {[
          { key:'loans',        label:'Loan Approvals', count: pending.length },
          { key:'all-loans',    label:'All Loans' },
          { key:'users',        label:'All Users' },
          { key:'accounts',     label:'All Accounts' },
          { key:'transactions', label:'All Transactions' },
        ].map(t => (
          <button key={t.key} className={`atab-btn${tab === t.key ? ' active' : ''}`} onClick={() => setTab(t.key)}>
            {t.label}
            {t.count > 0 && <span className="atab-badge">{t.count}</span>}
          </button>
        ))}
      </div>

      {tab === 'loans' && (
        <div className="card">
          <div className="card-header">
            <span className="card-title">Pending Loan Applications</span>
            <span className="badge badge-warning">{pending.length} pending</span>
          </div>
          {pending.length === 0 ? (
            <div className="empty-state"><p>✅ No pending loan applications</p></div>
          ) : (
            <div className="loan-approval-list">
              {pending.map(loan => (
                <div key={loan.id} className="loan-approval-card">
                  <div className="loan-approval-top">
                    <div className="loa-avatar">{loan.user?.firstName?.[0]}{loan.user?.lastName?.[0]}</div>
                    <div>
                      <p className="loa-name">{loan.user?.firstName} {loan.user?.lastName}</p>
                      <p className="loa-email">{loan.user?.email}</p>
                    </div>
                    <div className="loa-amount">{formatCurrency(loan.principalAmount)}</div>
                  </div>
                  <div className="loa-details">
                    {[
                      { l:'Type',    v: loan.loanType?.toUpperCase() },
                      { l:'Rate',    v: `${loan.interestRate}% p.a.` },
                      { l:'EMI',     v: formatCurrency(loan.emiAmount) + '/mo' },
                      { l:'Tenure',  v: `${loan.tenureMonths} months` },
                      { l:'Applied', v: formatDate(loan.createdAt) },
                    ].map(d => (
                      <div key={d.l} className="loa-detail-item">
                        <span className="loa-dl">{d.l}</span>
                        <span className="loa-dv">{d.v}</span>
                      </div>
                    ))}
                  </div>
                  {loan.purpose && <p className="loa-purpose">Purpose: {loan.purpose}</p>}
                  <div className="loa-actions">
                    <button className="btn btn-success" onClick={() => approveLoan(loan.id)}><Check size={15}/> Approve & Disburse</button>
                    <button className="btn btn-danger"  onClick={() => rejectLoan(loan.id)}><X size={15}/> Reject</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === 'all-loans' && (
        <div className="card">
          <div className="card-header"><span className="card-title">All Loan Applications</span></div>
          <div className="table-wrapper">
            <table className="data-table">
              <thead><tr><th>Customer</th><th>Type</th><th>Amount</th><th>EMI</th><th>Tenure</th><th>Status</th><th>Applied</th></tr></thead>
              <tbody>
                {loans.map(l => (
                  <tr key={l.id}>
                    <td style={{fontWeight:600}}>{l.user?.firstName} {l.user?.lastName}</td>
                    <td><span className="badge badge-primary" style={{textTransform:'capitalize'}}>{l.loanType}</span></td>
                    <td style={{fontWeight:700}}>{formatCurrency(l.principalAmount)}</td>
                    <td>{formatCurrency(l.emiAmount)}/mo</td>
                    <td>{l.tenureMonths}m</td>
                    <td><span className={`badge badge-${loanBadge(l.status)}`} style={{textTransform:'capitalize'}}>{l.status}</span></td>
                    <td style={{color:'var(--gray-400)',fontSize:'0.8rem'}}>{formatDate(l.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'users' && (
        <div className="card">
          <div className="card-header"><span className="card-title">All Customers</span></div>
          <div className="table-wrapper">
            <table className="data-table">
              <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Joined</th><th>Status</th><th>Action</th></tr></thead>
              <tbody>
                {users.map(u => (
                  <tr key={u.id}>
                    <td>
                      <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                        <div className="loa-avatar" style={{width:32,height:32,fontSize:'0.7rem'}}>{u.firstName?.[0]}{u.lastName?.[0]}</div>
                        <span style={{fontWeight:600}}>{u.firstName} {u.lastName}</span>
                      </div>
                    </td>
                    <td>{u.email}</td>
                    <td>{u.phone}</td>
                    <td style={{color:'var(--gray-400)',fontSize:'0.8rem'}}>{formatDate(u.createdAt)}</td>
                    <td><span className={`badge ${u.isActive ? 'badge-success' : 'badge-danger'}`}>{u.isActive ? 'Active' : 'Inactive'}</span></td>
                    <td><button className={`btn btn-xs ${u.isActive ? 'btn-danger' : 'btn-success'}`} onClick={() => toggleUser(u.id)}>{u.isActive ? 'Deactivate' : 'Activate'}</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'accounts' && (
        <div className="card">
          <div className="card-header"><span className="card-title">All Accounts</span></div>
          <div className="table-wrapper">
            <table className="data-table">
              <thead><tr><th>Holder</th><th>Account No.</th><th>Type</th><th>Balance</th><th>Status</th><th>Opened</th></tr></thead>
              <tbody>
                {accounts.map(a => (
                  <tr key={a.id}>
                    <td style={{fontWeight:600}}>{a.user?.firstName} {a.user?.lastName}</td>
                    <td>••••{String(a.accountNumber).slice(-4)}</td>
                    <td><span className="badge badge-primary" style={{textTransform:'capitalize'}}>{a.accountType}</span></td>
                    <td style={{fontWeight:700}}>{formatCurrency(a.balance)}</td>
                    <td><span className={`badge ${a.isActive ? 'badge-success' : 'badge-danger'}`}>{a.isActive ? 'Active' : 'Inactive'}</span></td>
                    <td style={{color:'var(--gray-400)',fontSize:'0.8rem'}}>{formatDate(a.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'transactions' && (
        <div className="card">
          <div className="card-header"><span className="card-title">All Transactions</span></div>
          <div className="table-wrapper">
            <table className="data-table">
              <thead><tr><th>Type</th><th>From</th><th>To</th><th>Amount</th><th>Status</th><th>Date</th></tr></thead>
              <tbody>
                {transactions.map(t => (
                  <tr key={t.id}>
                    <td><span className={`badge badge-${txnBadge(t.type)}`} style={{textTransform:'capitalize'}}>{t.type.replace('_',' ')}</span></td>
                    <td>{t.fromAccount ? '••••' + String(t.fromAccount.accountNumber).slice(-4) : '—'}</td>
                    <td>{t.toAccount ? '••••' + String(t.toAccount.accountNumber).slice(-4) : '—'}</td>
                    <td style={{fontWeight:700}}>{formatCurrency(t.amount)}</td>
                    <td><span className="badge badge-success">{t.status}</span></td>
                    <td style={{color:'var(--gray-400)',fontSize:'0.8rem'}}>{formatDate(t.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;