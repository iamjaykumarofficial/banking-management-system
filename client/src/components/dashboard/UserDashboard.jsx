import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { fetchAccounts } from '../../redux/slices/accountSlice';
import { fetchTransactions } from '../../redux/slices/transactionSlice';
import { fetchLoans } from '../../redux/slices/loanSlice';
import StatisticsCard from './StatisticsCard';
import { Wallet, ArrowUpDown, FileText, TrendingUp, ArrowRight, ArrowDownLeft, ArrowUpRight } from 'lucide-react';
import { formatCurrency, formatDateTime } from '../../utils/helpers';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import './UserDashboard.css';

const UserDashboard = () => {
  const dispatch  = useDispatch();
  const navigate  = useNavigate();
  const { accounts }     = useSelector(s => s.accounts);
  const { transactions } = useSelector(s => s.transactions);
  const { loans }        = useSelector(s => s.loans);

  useEffect(() => {
    dispatch(fetchAccounts());
    dispatch(fetchTransactions({ limit: 8 }));
    dispatch(fetchLoans());
  }, [dispatch]);

  const totalBalance = (accounts || []).reduce((sum, a) => sum + parseFloat(a.balance || 0), 0);
  const activeLoans  = (loans || []).filter(l => l.status === 'active');
  const totalLoan    = activeLoans.reduce((sum, l) => sum + parseFloat(l.remainingAmount || 0), 0);

  const chartData = [...(transactions || [])].reverse().slice(-7).map(t => ({
    date:   new Date(t.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }),
    amount: t.amount,
  }));

  const txnBadge = type => {
    const m = { deposit:'success', withdrawal:'danger', transfer:'info', loan_disbursement:'success', loan_repayment:'warning' };
    return m[type] || 'gray';
  };
  const txnLabel = type => {
    const m = { deposit:'Deposit', withdrawal:'Withdrawal', transfer:'Transfer', loan_disbursement:'Loan Credit', loan_repayment:'EMI Paid' };
    return m[type] || type;
  };
  const isCredit = type => ['deposit', 'loan_disbursement'].includes(type);

  return (
    <div className="user-dash fade-in">

      {/* Statistics Cards */}
      <div className="grid-4">
        <StatisticsCard
          title="Total Balance"
          value={formatCurrency(totalBalance)}
          icon={<Wallet size={21}/>}
          color="blue"
          subtitle={`${(accounts || []).length} account(s)`}
          onClick={() => navigate('/accounts')}
        />
        <StatisticsCard
          title="Transactions"
          value={(transactions || []).length}
          icon={<ArrowUpDown size={21}/>}
          color="teal"
          subtitle="All time"
          onClick={() => navigate('/transactions')}
        />
        <StatisticsCard
          title="Active Loans"
          value={activeLoans.length}
          icon={<FileText size={21}/>}
          color="orange"
          subtitle={activeLoans.length ? `${formatCurrency(totalLoan)} due` : 'No active loans'}
          onClick={() => navigate('/loans')}
        />
        <StatisticsCard
          title="Accounts"
          value={(accounts || []).length}
          icon={<TrendingUp size={21}/>}
          color="green"
          subtitle="Open accounts"
          onClick={() => navigate('/accounts')}
        />
      </div>

      {/* Mid Grid */}
      <div className="dash-mid-grid">

        {/* Chart */}
        <div className="card">
          <div className="card-header">
            <span className="card-title">Transaction Activity</span>
            <Link to="/transactions" className="btn btn-secondary btn-sm">View All <ArrowRight size={13}/></Link>
          </div>
          {chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height={210}>
              <AreaChart data={chartData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor="#1a56db" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#1a56db" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false}/>
                <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false}/>
                <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v}`}/>
                <Tooltip
                  contentStyle={{ borderRadius: 10, border: '1px solid #e5e7eb', fontSize: 12 }}
                  formatter={v => [formatCurrency(v), 'Amount']}
                />
                <Area type="monotone" dataKey="amount" stroke="#1a56db" strokeWidth={2.5} fill="url(#areaGrad)" dot={{ r: 3.5, fill: '#1a56db', strokeWidth: 0 }}/>
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div className="empty-state" style={{ padding: '40px 0' }}>
              <p>No transaction data yet</p>
            </div>
          )}
        </div>

        {/* Accounts */}
        <div className="card">
          <div className="card-header">
            <span className="card-title">My Accounts</span>
            <Link to="/accounts" className="btn btn-secondary btn-sm">Manage</Link>
          </div>
          {(accounts || []).length === 0 ? (
            <div className="empty-state"><p>No accounts found</p></div>
          ) : (
            <div className="account-list">
              {accounts.map(acc => (
                <div key={acc.id} className="account-row">
                  <div className={`account-row-icon acc-${acc.accountType}`}>
                    {acc.accountType === 'savings' ? '💰' : acc.accountType === 'current' ? '🔄' : '🏦'}
                  </div>
                  <div className="account-row-info">
                    <p className="acc-type">{acc.accountType.replace('_', ' ').toUpperCase()}</p>
                    <p className="acc-num">••••{acc.accountNumber?.slice(-4)} · {acc.ifscCode || 'NEXB0001234'}</p>
                  </div>
                  <div className="acc-bal">{formatCurrency(acc.balance)}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="card">
        <div className="card-header">
          <span className="card-title">Recent Transactions</span>
          <Link to="/transactions" className="btn btn-secondary btn-sm">View All <ArrowRight size={13}/></Link>
        </div>
        {(transactions || []).length === 0 ? (
          <div className="empty-state"><p>No transactions yet. Start by making a deposit!</p></div>
        ) : (
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Transaction</th>
                  <th>Type</th>
                  <th>Amount</th>
                  <th>Balance After</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map(t => (
                  <tr key={t.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div className={`txn-icon ${isCredit(t.type) ? 'deposit' : 'withdrawal'}`}>
                          {isCredit(t.type) ? <ArrowDownLeft size={15}/> : <ArrowUpRight size={15}/>}
                        </div>
                        <div>
                          <p style={{ fontWeight: 600, fontSize: '0.85rem' }}>{t.description || txnLabel(t.type)}</p>
                          <p style={{ fontSize: '0.75rem', color: 'var(--gray-400)' }}>
                            <span className="ref-code">{t.referenceId?.slice(-8)}</span>
                          </p>
                        </div>
                      </div>
                    </td>
                    <td><span className={`badge badge-${txnBadge(t.type)}`}>{txnLabel(t.type)}</span></td>
                    <td className={isCredit(t.type) ? 'amount-credit' : 'amount-debit'}>
                      {isCredit(t.type) ? '+' : '-'}{formatCurrency(t.amount)}
                    </td>
                    <td style={{ color: 'var(--gray-600)', fontWeight: 500 }}>
                      {t.balanceAfter != null ? formatCurrency(t.balanceAfter) : '—'}
                    </td>
                    <td style={{ color: 'var(--gray-400)', fontSize: '0.8rem' }}>{formatDateTime(t.createdAt)}</td>
                    <td><span className="badge badge-success">{t.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserDashboard;